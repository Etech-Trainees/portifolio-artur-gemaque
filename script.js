document.addEventListener('DOMContentLoaded', () => {
    function parseMarkdown(text) {
        if (!text) return '';

        const lines = text.split('\n');
        let html = '';
        let inUl = false;
        let inBlockquote = false;

        const closeUl = () => { if (inUl) { html += '</ul>'; inUl = false; } };
        const closeBlockquote = () => { if (inBlockquote) { html += '</blockquote>'; inBlockquote = false; } };

        const inline = (str) => str
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" class="md-link">$1</a>');

        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];

            // Horizontal rule
            if (/^---+$/.test(line.trim())) {
                closeUl(); closeBlockquote();
                html += '<hr class="md-hr">';
                continue;
            }

            // Headings
            const h3 = line.match(/^### (.+)/);
            const h2 = line.match(/^## (.+)/);
            const h1 = line.match(/^# (.+)/);
            if (h1) { closeUl(); closeBlockquote(); html += `<h2 class="md-h1">${inline(h1[1])}</h2>`; continue; }
            if (h2) { closeUl(); closeBlockquote(); html += `<h3 class="md-h2">${inline(h2[1])}</h3>`; continue; }
            if (h3) { closeUl(); closeBlockquote(); html += `<h4 class="md-h3">${inline(h3[1])}</h4>`; continue; }

            // Blockquote
            const bq = line.match(/^> (.+)/);
            if (bq) {
                closeUl();
                if (!inBlockquote) { html += '<blockquote class="md-blockquote">'; inBlockquote = true; }
                html += `<p>${inline(bq[1])}</p>`;
                continue;
            } else {
                closeBlockquote();
            }

            // Unordered list
            const li = line.match(/^[-*] (.+)/);
            if (li) {
                if (!inUl) { html += '<ul class="md-ul">'; inUl = true; }
                html += `<li>${inline(li[1])}</li>`;
                continue;
            } else {
                closeUl();
            }

            // Empty line → paragraph break
            if (line.trim() === '') {
                html += '<br>';
                continue;
            }

            // Normal paragraph line
            html += `<p class="md-p">${inline(line)}</p>`;
        }

        closeUl();
        closeBlockquote();
        return html;
    }

    // --- Language Initialization & Routing ---
    const urlParams = new URLSearchParams(window.location.search);
    let langParam = urlParams.get('lang');
    let savedLang = localStorage.getItem('portfolio_lang');
    
    window.currentLang = 'pt';
    if (langParam && ['pt', 'en', 'fr'].includes(langParam)) {
        window.currentLang = langParam;
        localStorage.setItem('portfolio_lang', langParam);
    } else if (savedLang && ['pt', 'en', 'fr'].includes(savedLang)) {
        window.currentLang = savedLang;
    }

    let currentFilter = 'all';
    let data = window.portfolioData[window.currentLang];
    
    // Updates internal links to preserve the lang parameter
    function updateNavigationLinks(lang) {
        document.querySelectorAll('a').forEach(a => {
            const href = a.getAttribute('href');
            if (href && (href.startsWith('projects.html') || href.startsWith('index.html'))) {
                const base = href.split('?')[0].split('#')[0];
                const hash = href.includes('#') ? '#' + href.split('#')[1] : '';
                a.setAttribute('href', `${base}?lang=${lang}${hash}`);
            }
        });
    }

    // Call it initially
    updateNavigationLinks(window.currentLang);

    function renderContent() {
        data = window.portfolioData[window.currentLang];
        const ui = window.uiTranslations[window.currentLang];

        // Update static UI translations
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (ui[key]) el.textContent = ui[key];
        });

    // --- Render Hero ---
    const heroName = document.getElementById('hero-name');
    if (heroName) heroName.textContent = data.personal.name;
    const heroRoles = document.getElementById('hero-roles');
    if (heroRoles) heroRoles.textContent = data.personal.roles.join(' | ');
    const heroIntro = document.getElementById('hero-intro-text');
    if (heroIntro) heroIntro.textContent = data.personal.intro;



// --- Project Modal Logic ---
    const projectModal = document.getElementById('project-modal');
    const pmClose = document.getElementById('project-close');
    const pmBackdrop = document.getElementById('project-modal-backdrop');
    
    function openProjectModal(project) {
        if (!projectModal) return; // Guard for pages without modal
        
        document.getElementById('modal-project-id').textContent = project.id || '';
        document.getElementById('modal-project-title').textContent = project.title || '';
        
        document.getElementById('modal-project-desc').innerHTML = parseMarkdown(project.description || '');
        
        const tagsContainer = document.getElementById('modal-project-tags');
        tagsContainer.innerHTML = '';
        if (project.tags) {
            project.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'project-tag';
                span.textContent = tag;
                tagsContainer.appendChild(span);
            });
        }
        
        const footerEl = document.getElementById('modal-project-footer');
        if (footerEl) {
            const ui = window.uiTranslations[window.currentLang] || {};
            if (project.link && project.link !== '#') {
                footerEl.innerHTML = `<a href="${project.link}" target="_blank" class="modal-saiba-mais">${ui.learnMore || 'Saiba mais'} ↗</a>`;
            } else {
                footerEl.innerHTML = '';
            }
        }
        
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
    
    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    if (pmClose && pmBackdrop) {
        pmClose.addEventListener('click', closeProjectModal);
        pmBackdrop.addEventListener('click', closeProjectModal);
    }




    // --- Render Experience ---
    const expTimeline = document.getElementById('experience-timeline');
    if (expTimeline) {
        expTimeline.innerHTML = '';
        data.experience.forEach(exp => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            
            let doodlesHtml = '';
            if (exp.doodles && exp.doodles.length > 0) {
                exp.doodles.forEach(d => {
                    doodlesHtml += `<img src="${d.url}" class="doodle" style="${d.style}" alt="">`;
                });
            }

            item.innerHTML = `
                ${doodlesHtml}
                <div class="timeline-date">${exp.period}</div>
                <h3 class="timeline-title">${exp.role}</h3>
                <div class="timeline-subtitle">${exp.company}</div>
                <p class="timeline-desc">${exp.description}</p>
            `;
            expTimeline.appendChild(item);
        });
    }


    // --- Render Education ---
    const eduTimeline = document.getElementById('education-timeline');
    if (eduTimeline) {
        eduTimeline.innerHTML = '';
        data.education.forEach(edu => {
            const item = document.createElement('div');
            item.className = 'timeline-item';
            
            let doodlesHtml = '';
        if (edu.doodles && edu.doodles.length > 0) {
            edu.doodles.forEach(d => {
                doodlesHtml += `<img src="${d.url}" class="doodle" style="${d.style}" alt="">`;
            });
        }
        
        let highlightsHtml = '';
        if (edu.highlights && edu.highlights.length > 0) {
            highlightsHtml = `<div class="timeline-highlights">`;
            edu.highlights.forEach(h => {
                const dateHtml = h.date ? `<span class="highlight-date">${h.date}</span>` : '';
                highlightsHtml += `
                    <div class="timeline-highlight-item">
                        <div class="highlight-header">
                            <span class="highlight-title">${h.title}</span>
                            ${dateHtml}
                        </div>
                        <p class="highlight-desc">${h.description}</p>
                    </div>
                `;
            });
            highlightsHtml += `</div>`;
        }

        item.innerHTML = `
            ${doodlesHtml}
            <div class="timeline-date">${edu.period}</div>
            <h3 class="timeline-title">${edu.degree}</h3>
            <div class="timeline-subtitle">${edu.institution}</div>
            <p class="timeline-desc">${edu.description}</p>
            ${highlightsHtml}
        `;
        eduTimeline.appendChild(item);
        });
    }



    // --- Render Contact ---
    const contactLinks = document.getElementById('contact-links');
    if (contactLinks) {
        contactLinks.innerHTML = `
            <a href="mailto:${data.personal.email}" class="contact-link">Email</a>
            <a href="${data.personal.links.linkedin}" target="_blank" class="contact-link">LinkedIn</a>
            <a href="${data.personal.links.github}" target="_blank" class="contact-link">GitHub</a>
        `;
    }

    // Footer Year
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) yearSpan.textContent = new Date().getFullYear();

    }
    
    renderContent(); // Initial full render
    
    // --- Interactions ---

    // Navbar show/hide on scroll
    const navbar = document.querySelector('.navbar');
    const verticalNav = document.querySelector('.vertical-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            if (navbar) navbar.classList.remove('hidden-onload');
            if (verticalNav) verticalNav.classList.remove('hidden-onload');
        } else {
            // Only add hidden-onload if the element has it by default (we didn't add it to projects.html)
            if (navbar && document.querySelector('.hero-section')) navbar.classList.add('hidden-onload');
            if (verticalNav) verticalNav.classList.add('hidden-onload');
        }
    });

    // ScrollSpy for Vertical Navigation
    const navLinks = document.querySelectorAll('.vertical-nav .nav-links a');
    const spyOptions = {
        root: null,
        rootMargin: "-30% 0px -60% 0px", // Trigger when section is in upper-middle of screen
        threshold: 0
    };
    const spyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, spyOptions);

    document.querySelectorAll('section').forEach(sec => spyObserver.observe(sec));

    // Fade-in animations via Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(section => {
        observer.observe(section);
    });



    // Language Selector Logic (UI and CV link update)
    const langBtns = document.querySelectorAll('.lang-btn');
    const cvDownloadBtn = document.getElementById('cv-download-btn');
    
    function updateLanguageUI(lang) {
        if (langBtns.length) {
            langBtns.forEach(b => b.classList.remove('active'));
            const activeBtn = Array.from(langBtns).find(b => b.dataset.lang === lang);
            if (activeBtn) activeBtn.classList.add('active');
        }

        if (cvDownloadBtn) {
            if (lang === 'pt') {
                cvDownloadBtn.href = 'assets/cv/portugues_cv.pdf';
                cvDownloadBtn.textContent = 'Download CV (PT)';
                cvDownloadBtn.download = 'Artur_Gemaque_CV_PT.pdf';
            } else if (lang === 'en') {
                cvDownloadBtn.href = 'assets/cv/english_cv.pdf';
                cvDownloadBtn.textContent = 'Download CV (EN)';
                cvDownloadBtn.download = 'Artur_Gemaque_CV_EN.pdf';
            } else if (lang === 'fr') {
                cvDownloadBtn.href = 'assets/cv/french_cv.pdf';
                cvDownloadBtn.textContent = 'Download CV (FR)';
                cvDownloadBtn.download = 'Artur_Gemaque_CV_FR.pdf';
            }
        }
    }

    // Init UI on load
    updateLanguageUI(window.currentLang);

    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const lang = e.target.dataset.lang;
            if (lang === window.currentLang) return;
            
            updateLanguageUI(lang);
            
            // Save state and update URL silently
            localStorage.setItem('portfolio_lang', lang);
            const newUrl = new URL(window.location);
            newUrl.searchParams.set('lang', lang);
            window.history.replaceState({}, '', newUrl);
            
            updateNavigationLinks(lang);
            
            window.currentLang = lang;
            renderContent();
            // Trigger custom event so projects.html can also re-render its table if needed
            document.dispatchEvent(new Event('languageChanged'));
        });
    });

});

/* ── Perspective Marquee — Stack Section ───────────────── */
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('stack-track');
    if (!track) return;

    const STACK_ITEMS = [
        "Python", "n8n", "React", "Next.js", "TypeScript",
        "LangChain", "OpenAI API", "Supabase", "Docker", "Git",
        "SQL", "Pandas", "NumPy", "Hugging Face", "RAG Pipelines",
        "REST API", "Webhooks", "Agno Framework", "JavaScript",
        "HTML", "CSS", "LLM Prompting", "CAD", "RPA Workflows"
    ];

    const PIXELS_PER_FRAME = 1.4;
    const rendered = [...STACK_ITEMS, ...STACK_ITEMS, ...STACK_ITEMS];

    rendered.forEach(item => {
        const span = document.createElement('span');
        span.className = 'stack-item';
        span.textContent = item;
        track.appendChild(span);
    });

    const FONT_SIZE_PX = 45;
    const PAD_PX = 38;
    const approxSetWidth = STACK_ITEMS.reduce(
        (acc, item) => acc + item.length * FONT_SIZE_PX * 0.55 + PAD_PX, 0
    );

    let offset = 0;
    let rafId = null;

    function animate() {
        offset -= PIXELS_PER_FRAME;
        if (Math.abs(offset) >= approxSetWidth) offset += approxSetWidth;
        track.style.transform = 'translateX(' + offset + 'px)';

        const wrapper = track.parentElement && track.parentElement.parentElement;
        if (wrapper) {
            const wRect = wrapper.getBoundingClientRect();
            const viewCenter = wRect.left + wRect.width / 2;
            const halfW = wRect.width / 2;
            const items = track.children;
            for (let i = 0; i < items.length; i++) {
                const el = items[i];
                const r = el.getBoundingClientRect();
                const elCenter = r.left + r.width / 2;
                const norm = (elCenter - viewCenter) / halfW;
                const dist = Math.min(1, Math.abs(norm));
                el.style.filter  = 'blur(' + (dist * 5).toFixed(1) + 'px)';
                el.style.opacity = (1 - dist * 0.45).toFixed(2);
            }
        }
        rafId = requestAnimationFrame(animate);
    }

    animate();

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(rafId);
        } else {
            animate();
        }
    });
});

/* ── Perspective Marquee — Events Section ───────────────── */
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('events-track');
    if (!track) return;

    // Fetch events from data
    const langData = window.portfolioData && window.portfolioData['pt'] ? window.portfolioData['pt'].events : [];
    
    // Parse events to get only the name (ignore roles, dates, or counts after a dash)
    const EVENTS_ITEMS = langData.map(event => {
        const text = typeof event === 'object' ? event.text : event;
        
        // Split by em-dash, en-dash, hyphen, or opening parenthesis to get just the base name
        const splitText = text.split(/\s*[—\-]\s*|\s*\(/)[0];
        const name = splitText.trim();
        
        return { name };
    }).filter(e => e.name);

    const PIXELS_PER_FRAME = 1.4;
    // Triple the array for seamless looping
    const rendered = [...EVENTS_ITEMS, ...EVENTS_ITEMS, ...EVENTS_ITEMS];

    rendered.forEach(item => {
        const span = document.createElement('span');
        span.className = 'stack-item'; // Reusing the same class for styling
        span.textContent = item.name;
        track.appendChild(span);
    });

    // Approximate width calculation
    const FONT_SIZE_PX = 45;
    const PAD_PX = 38;
    const approxSetWidth = EVENTS_ITEMS.reduce(
        (acc, item) => acc + item.name.length * FONT_SIZE_PX * 0.55 + PAD_PX, 0
    );

    let offset = -approxSetWidth; // Start shifted left so it can scroll right
    let rafId = null;

    function animateEvents() {
        offset += PIXELS_PER_FRAME; // Move right
        if (offset >= 0) offset -= approxSetWidth;
        track.style.transform = 'translateX(' + offset + 'px)';

        const wrapper = track.parentElement && track.parentElement.parentElement;
        if (wrapper) {
            const wRect = wrapper.getBoundingClientRect();
            const viewCenter = wRect.left + wRect.width / 2;
            const halfW = wRect.width / 2;
            const items = track.children;
            for (let i = 0; i < items.length; i++) {
                const el = items[i];
                const r = el.getBoundingClientRect();
                const elCenter = r.left + r.width / 2;
                const norm = (elCenter - viewCenter) / halfW;
                const dist = Math.min(1, Math.abs(norm));
                el.style.filter  = 'blur(' + (dist * 5).toFixed(1) + 'px)';
                el.style.opacity = (1 - dist * 0.45).toFixed(2);
            }
        }
        rafId = requestAnimationFrame(animateEvents);
    }

    animateEvents();

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(rafId);
        } else {
            animateEvents();
        }
    });
});
