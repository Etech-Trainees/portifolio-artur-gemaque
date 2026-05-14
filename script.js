document.addEventListener('DOMContentLoaded', () => {
    const data = window.portfolioData;

    // --- Render Hero ---
    document.getElementById('hero-name').textContent = data.personal.name;
    document.getElementById('hero-roles').textContent = data.personal.roles.join(' | ');
    document.getElementById('hero-intro-text').textContent = data.personal.intro;

    // --- Render About ---
    document.getElementById('about-content').innerHTML = `
        <p>${data.personal.intro}</p>
        <p class="mt-sm">I didn’t deliberately plan this path, but I realized that each step organically led me to be part of the innovation, technology, and digital sector. Today, I am fluent in English and seeking job opportunities abroad.</p>
    `;


    // --- Render Projects ---
    const projectsGrid = document.getElementById('projects-grid');

    function renderProjects(filter = 'all') {
        projectsGrid.innerHTML = '';
        data.projects.forEach(project => {
            if (filter === 'all' || project.category === filter) {
                const card = document.createElement('div');
                card.className = 'project-card';
                
                let doodlesHtml = '';
                if (project.doodles && project.doodles.length > 0) {
                    project.doodles.forEach(d => {
                        doodlesHtml += `<img src="${d.url}" class="doodle" style="${d.style}" alt="">`;
                    });
                }

                card.innerHTML = `
                    ${doodlesHtml}
                    <span class="project-category">${project.category}</span>
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-desc">${project.description}</p>
                `;
                projectsGrid.appendChild(card);
            }
        });
    }

    renderProjects(); // Initial render

    // Project Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderProjects(e.target.dataset.filter);
        });
    });

    // --- Render Experience ---
    const expTimeline = document.getElementById('experience-timeline');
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

    // --- Render Education ---
    const eduTimeline = document.getElementById('education-timeline');
    data.education.forEach(edu => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        
        let doodlesHtml = '';
        if (edu.doodles && edu.doodles.length > 0) {
            edu.doodles.forEach(d => {
                doodlesHtml += `<img src="${d.url}" class="doodle" style="${d.style}" alt="">`;
            });
        }

        item.innerHTML = `
            ${doodlesHtml}
            <div class="timeline-date">${edu.period}</div>
            <h3 class="timeline-title">${edu.degree}</h3>
            <div class="timeline-subtitle">${edu.institution}</div>
            <p class="timeline-desc">${edu.description}</p>
        `;
        eduTimeline.appendChild(item);
    });

    // --- Render University Highlights & Events ---
    const uniList = document.getElementById('university-list');
    data.university.forEach(itemData => {
        const item = document.createElement('div');
        item.className = 'award-item'; // Reusing the same CSS class for styling
        
        let doodlesHtml = '';
        if (itemData.doodles && itemData.doodles.length > 0) {
            itemData.doodles.forEach(d => {
                doodlesHtml += `<img src="${d.url}" class="doodle" style="${d.style}" alt="">`;
            });
        }

        item.innerHTML = `
            ${doodlesHtml}
            <h4 class="award-title">${itemData.title}</h4>
            <p class="award-desc">${itemData.description}</p>
        `;
        uniList.appendChild(item);
    });

    const eventsList = document.getElementById('events-list');
    data.events.forEach(eventData => {
        const isObject = typeof eventData === 'object' && eventData !== null;
        const eventText = isObject ? eventData.text : eventData;
        
        const item = document.createElement('div');
        item.className = 'event-item';
        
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

    // --- Render Contact ---
    const contactLinks = document.getElementById('contact-links');
    contactLinks.innerHTML = `
        <a href="mailto:${data.personal.email}" class="contact-link">Email</a>
        <a href="${data.personal.links.linkedin}" target="_blank" class="contact-link">LinkedIn</a>
        <a href="${data.personal.links.github}" target="_blank" class="contact-link">GitHub</a>
    `;

    // Footer Year
    document.getElementById('current-year').textContent = new Date().getFullYear();

    // --- Interactions ---

    // Navbar show/hide on scroll
    const navbar = document.querySelector('.navbar');
    const verticalNav = document.querySelector('.vertical-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.remove('hidden-onload');
            verticalNav.classList.remove('hidden-onload');
        } else {
            navbar.classList.add('hidden-onload');
            verticalNav.classList.add('hidden-onload');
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

    aiToggle.addEventListener('click', () => {
        aiModal.classList.toggle('active');
    });

    aiClose.addEventListener('click', () => {
        aiModal.classList.remove('active');
    });

    // Language Selector Logic (UI only for now)
    const langBtns = document.querySelectorAll('.lang-btn');
    langBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            langBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            // Logic to reload data.js with different language goes here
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
