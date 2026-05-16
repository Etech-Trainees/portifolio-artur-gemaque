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

    window.currentLang = 'pt';
    let currentFilter = 'all';
    let data = window.portfolioData[window.currentLang];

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

    // --- Render About ---
    const aboutContent = document.getElementById('about-content');
    if (aboutContent) {
        aboutContent.innerHTML = `
            <p>${data.personal.intro}</p>
            <p class="mt-sm">${ui.heroDesc}</p>
        `;
    }


    // --- Render Projects ---
    const projectsGrid = document.getElementById('projects-grid');

    function renderProjects(filter = 'all') {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = '';
        data.projects.forEach(project => {
            if (filter === 'all' || project.category === filter) {
                const card = document.createElement('a'); // Using anchor for semantic clickability
                card.className = 'project-card';
                card.href = "#"; // Prevent default jump
                
                let tagsHtml = '';
                if (project.tags) {
                    tagsHtml = `<div class="project-tags">` + 
                        project.tags.map(tag => `<span class="project-tag">${tag}</span>`).join('') +
                        `</div>`;
                }

                const preview = project.description && project.description.length > 110
                    ? project.description.slice(0, 110).trimEnd() + '…'
                    : (project.description || '');

                card.innerHTML = `
                    <div class="project-thumbnail">
                        <img src="${project.thumbnail || 'assets/placeholder.png'}" alt="${project.title}">
                    </div>
                    <div class="project-content">
                        <h3 class="project-title">${project.title} <span class="project-arrow">↗</span></h3>
                        <p class="project-desc">${preview}</p>
                    </div>
                    <div class="project-footer">
                        ${tagsHtml}
                    </div>
                `;
                
                // Attach Modal Event
                card.addEventListener('click', (e) => {
                    e.preventDefault();
                    openProjectModal(project);
                });

                projectsGrid.appendChild(card);
            }
        });
    }

    renderProjects(); // Initial render

    // --- Project Modal Logic ---
    const projectModal = document.getElementById('project-modal');
    const pmClose = document.getElementById('project-close');
    const pmBackdrop = document.getElementById('project-modal-backdrop');
    
    function openProjectModal(project) {
        if (!projectModal) return; // Guard for pages without modal
        
        document.getElementById('modal-project-id').textContent = project.id || '';
        document.getElementById('modal-project-title').textContent = project.title || '';

        const modalImg = document.getElementById('modal-project-image');
        const modalImgContainer = document.getElementById('modal-image-container');
        if (modalImg && modalImgContainer) {
            if (project.thumbnail) {
                modalImg.src = project.thumbnail;
                modalImg.alt = project.title;
                modalImgContainer.style.display = 'block';
            } else {
                modalImgContainer.style.display = 'none';
            }
        }
        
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

    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderProjects(currentFilter);
        });
    });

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

    // --- Render Events ---

    const eventsList = document.getElementById('events-list');
    if (eventsList) {
        eventsList.innerHTML = '';
        data.events.forEach(eventData => {
            const item = document.createElement('div');
            item.className = 'event-item';
            
            // Check if it's a string or object with doodles
            const isObject = typeof eventData === 'object';
            const eventText = isObject ? eventData.text : eventData;
            
            let doodlesHtml = '';
            if (isObject && eventData.doodles && eventData.doodles.length > 0) {
                eventData.doodles.forEach(d => {
                    doodlesHtml += `<img src="${d.url}" class="doodle" style="${d.style}" alt="">`;
                });
            }

            item.innerHTML = `
                ${doodlesHtml}
                <span>${eventText}</span>
            `;
            eventsList.appendChild(item);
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

    // AI Modal Toggle
    const aiToggle = document.getElementById('ai-toggle');
    const aiModal = document.getElementById('ai-modal');
    const aiClose = document.getElementById('ai-close');

    if (aiToggle && aiModal) {
        aiToggle.addEventListener('click', () => {
            aiModal.classList.toggle('active');
        });
    }

    if (aiClose && aiModal) {
        aiClose.addEventListener('click', () => {
            aiModal.classList.remove('active');
        });
    }

    // Language Selector Logic (UI and CV link update)
    const langBtns = document.querySelectorAll('.lang-btn');
    const cvDownloadBtn = document.getElementById('cv-download-btn');
    
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            langBtns.forEach(b => b.classList.remove('active'));
            const clickedBtn = e.target;
            clickedBtn.classList.add('active');
            
            const lang = clickedBtn.dataset.lang;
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
            
            window.currentLang = lang;
            renderContent();
            // Trigger custom event so projects.html can also re-render its table if needed
            document.dispatchEvent(new Event('languageChanged'));
        });
    });

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
        body.classList.add('light-mode');
        themeToggle.innerHTML = 'Dark';
    } else {
        themeToggle.innerHTML = 'Light';
    }

    themeToggle.addEventListener('click', () => {
        body.classList.toggle('light-mode');
        if (body.classList.contains('light-mode')) {
            localStorage.setItem('theme', 'light');
            themeToggle.innerHTML = 'Dark';
        } else {
            localStorage.setItem('theme', 'dark');
            themeToggle.innerHTML = 'Light';
        }
    });
});
