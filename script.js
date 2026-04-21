document.addEventListener('DOMContentLoaded', () => {

    /* =============================================
       1. CUSTOM CURSOR
    ============================================= */
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
    });

    function animateRing() {
        ringX += (mouseX - ringX) * 0.12;
        ringY += (mouseY - ringY) * 0.12;
        cursorRing.style.left = ringX + 'px';
        cursorRing.style.top = ringY + 'px';
        requestAnimationFrame(animateRing);
    }
    animateRing();

    document.querySelectorAll('a, button, .faq-question, .glass-card').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(2)';
            cursorDot.style.background = '#a78bfa';
            cursorRing.style.width = '48px';
            cursorRing.style.height = '48px';
            cursorRing.style.borderColor = 'rgba(139,92,246,0.7)';
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorDot.style.background = '#06b6d4';
            cursorRing.style.width = '32px';
            cursorRing.style.height = '32px';
            cursorRing.style.borderColor = 'rgba(139,92,246,0.5)';
        });
    });

    /* =============================================
       2. SCROLL PROGRESS BAR
    ============================================= */
    const progressBar = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const maxScroll = document.body.scrollHeight - window.innerHeight;
        const pct = (scrolled / maxScroll) * 100;
        progressBar.style.width = pct + '%';
    });

    /* =============================================
       3. STICKY NAVBAR SCROLL EFFECT + ACTIVE LINKS
    ============================================= */
    const navbar = document.getElementById('navbar');
    const navLinkEls = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active section highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) current = section.id;
        });
        navLinkEls.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    /* =============================================
       4. MOBILE MENU
    ============================================= */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.getElementById('menuIcon');

    mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileNav.classList.toggle('open');
        menuIcon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    });

    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            menuIcon.className = 'fa-solid fa-bars';
        });
    });

    /* =============================================
       5. SMOOTH SCROLL
    ============================================= */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

    /* =============================================
       6. SCROLL REVEAL (INTERSECTION OBSERVER)
    ============================================= */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                setTimeout(() => entry.target.classList.add('active'), i * 80);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    /* =============================================
       7. ANIMATED NUMBER COUNTERS
    ============================================= */
    const statValues = document.querySelectorAll('.stat-value[data-count]');

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.count);
            const suffix = el.dataset.suffix || '';
            const duration = 1800;
            const startTime = performance.now();

            function tick(now) {
                const elapsed = now - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
                const current = Math.round(target * eased);
                el.textContent = current + suffix;
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
            counterObserver.unobserve(el);
        });
    }, { threshold: 0.5 });

    statValues.forEach(el => counterObserver.observe(el));

    /* =============================================
       8. TYPEWRITER EFFECT (HERO)
    ============================================= */
    const words = ['busywork.', 'distraction.', 'burnout.', 'chaos.'];
    const typeTarget = document.getElementById('typewriter-word');
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 90;
    const deleteSpeed = 55;
    const pauseTime = 2200;

    function type() {
        const word = words[wordIndex];
        if (isDeleting) {
            typeTarget.textContent = word.slice(0, charIndex - 1);
            charIndex--;
        } else {
            typeTarget.textContent = word.slice(0, charIndex + 1);
            charIndex++;
        }

        let delay = isDeleting ? deleteSpeed : typeSpeed;

        if (!isDeleting && charIndex === word.length) {
            delay = pauseTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            delay = 400;
        }
        setTimeout(type, delay);
    }
    setTimeout(type, 1200);

    /* =============================================
       9. HERO PARTICLES
    ============================================= */
    const particleContainer = document.getElementById('heroParticles');
    const particleCount = 22;
    for (let i = 0; i < particleCount; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');
        const size = Math.random() * 4 + 1;
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 15;
        const isBlue = Math.random() > 0.5;
        p.style.cssText = `
            width: ${size}px; height: ${size}px;
            left: ${left}%;
            bottom: -20px;
            background: ${isBlue ? '#06b6d4' : '#8b5cf6'};
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
            box-shadow: 0 0 6px ${isBlue ? '#06b6d4' : '#8b5cf6'};
        `;
        particleContainer.appendChild(p);
    }

    /* =============================================
       10. TOAST NOTIFICATION (CTA Clicks)
    ============================================= */
    const toast = document.getElementById('toast');

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3500);
    }

    document.querySelectorAll('.cta-trigger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            showToast();
        });
    });

    /* =============================================
       11. FAQ ACCORDION
    ============================================= */
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const parentId = btn.getAttribute('data-target');
            const item = document.getElementById(parentId);
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
            if (!isOpen) item.classList.add('open');
        });
    });

});
