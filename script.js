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

    // Render Skills
    const skillsContainer = document.getElementById('skills-container');
    for (const [category, skills] of Object.entries(data.skills)) {
        const catDiv = document.createElement('div');
        catDiv.className = 'skill-category';

        const title = document.createElement('h4');
        title.textContent = category.toUpperCase();
        catDiv.appendChild(title);

        const list = document.createElement('div');
        list.className = 'skill-list';
        skills.forEach(skill => {
            const span = document.createElement('span');
            span.className = 'skill-tag';
            span.textContent = skill;
            list.appendChild(span);
        });

        catDiv.appendChild(list);
        skillsContainer.appendChild(catDiv);
    }

    // --- Render Services ---
    const servicesGrid = document.getElementById('services-grid');
    data.services.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.innerHTML = `
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        `;
        servicesGrid.appendChild(card);
    });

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
        item.innerHTML = `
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
        item.innerHTML = `
            <div class="timeline-date">${edu.period}</div>
            <h3 class="timeline-title">${edu.degree}</h3>
            <div class="timeline-subtitle">${edu.institution}</div>
            <p class="timeline-desc">${edu.description}</p>
        `;
        eduTimeline.appendChild(item);
    });

    // --- Render Awards & Events ---
    const awardsList = document.getElementById('awards-list');
    data.awards.forEach(award => {
        const item = document.createElement('div');
        item.className = 'award-item';
        item.innerHTML = `
            <h4 class="award-title">${award.title}</h4>
            <p class="award-desc">${award.description}</p>
        `;
        awardsList.appendChild(item);
    });

    const eventsList = document.getElementById('events-list');
    data.events.forEach(event => {
        const item = document.createElement('div');
        item.className = 'event-item';
        item.textContent = `> ${event}`;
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
