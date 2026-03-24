/* ==========================================
   CARLO MARASIGAN – PORTFOLIO SCRIPTS
   GSAP Animations, Particles, Interactions
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // ===== NAVBAR =====
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    // Sticky navbar
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // ===== TYPING ANIMATION =====
    const taglineEl = document.getElementById('heroTagline');
    const taglineText = "I build high-converting funnels, powerful landing pages, and intelligent automations that turn strangers into loyal customers.";
    let charIndex = 0;

    function typeWriter() {
        if (charIndex < taglineText.length) {
            // Remove existing cursor
            const existingCursor = taglineEl.querySelector('.cursor');
            if (existingCursor) existingCursor.remove();

            taglineEl.innerHTML += taglineText.charAt(charIndex);
            // Add cursor
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            taglineEl.appendChild(cursor);

            charIndex++;
            setTimeout(typeWriter, 28);
        }
    }

    setTimeout(typeWriter, 1200);

    // ===== PARTICLE CANVAS =====
    const canvas = document.getElementById('heroParticles');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resizeCanvas() {
        const heroSection = document.querySelector('.hero');
        canvas.width = heroSection.offsetWidth;
        canvas.height = heroSection.offsetHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.6;
            this.speedY = (Math.random() - 0.5) * 0.6;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0, 212, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    function initParticles() {
        resizeCanvas();
        particles = [];
        const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 80);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 212, 255, ${0.06 * (1 - dist / 150)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => { p.update(); p.draw(); });
        drawLines();
        animationId = requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
    window.addEventListener('resize', () => { initParticles(); });

    // ===== GSAP SCROLL ANIMATIONS =====
    // Fade-up elements
    gsap.utils.toArray('[data-animate="fade-up"]').forEach(el => {
        gsap.to(el, {
            opacity: 1, y: 0, duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
        });
    });

    // Fade-right
    gsap.utils.toArray('[data-animate="fade-right"]').forEach(el => {
        gsap.to(el, {
            opacity: 1, x: 0, duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
        });
    });

    // Fade-left
    gsap.utils.toArray('[data-animate="fade-left"]').forEach(el => {
        gsap.to(el, {
            opacity: 1, x: 0, duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
        });
    });

    // Fade-in
    gsap.utils.toArray('[data-animate="fade-in"]').forEach(el => {
        gsap.to(el, {
            opacity: 1, duration: 1,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' }
        });
    });

    // Hero elements – immediate animation (no scroll trigger)
    gsap.timeline({ delay: 0.3 })
        .to('.hero-title', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
        .to('.hero-subtitle', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4')
        .to('.hero-tagline', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .to('.hero-cta', { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .to('.hero-image', { opacity: 1, duration: 1, ease: 'power2.out' }, '-=0.6');

    // ===== STAT COUNTER ANIMATION =====
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(el => {
        const target = parseInt(el.dataset.count, 10);
        ScrollTrigger.create({
            trigger: el,
            start: 'top 85%',
            onEnter: () => {
                let current = 0;
                const duration = 1500;
                const step = target / (duration / 16);
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        current = target;
                        clearInterval(timer);
                    }
                    el.textContent = Math.round(current);
                    if (target === 100) el.textContent = Math.round(current) + '%';
                }, 16);
            },
            once: true
        });
    });

    // ===== SKILL BAR ANIMATION =====
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const width = bar.dataset.width + '%';
        ScrollTrigger.create({
            trigger: bar,
            start: 'top 90%',
            onEnter: () => {
                bar.style.width = width;
            },
            once: true
        });
    });

    // ===== SERVICE CARD EXPAND =====
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('click', () => {
            const wasActive = card.classList.contains('active');
            // Close all
            document.querySelectorAll('.service-card').forEach(c => c.classList.remove('active'));
            // Toggle clicked
            if (!wasActive) card.classList.add('active');
        });
    });

    // ===== CONTACT FORM =====
    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('formSubmitBtn');
    const formSuccess = document.getElementById('formSuccess');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Show loading
        submitBtn.querySelector('.btn-text').style.display = 'none';
        submitBtn.querySelector('.btn-loading').style.display = 'inline-flex';
        submitBtn.disabled = true;

        // Fake submission
        setTimeout(() => {
            submitBtn.querySelector('.btn-text').style.display = 'inline';
            submitBtn.querySelector('.btn-loading').style.display = 'none';
            submitBtn.disabled = false;
            submitBtn.style.display = 'none';
            formSuccess.style.display = 'block';
            form.reset();

            // Reset after 5s
            setTimeout(() => {
                formSuccess.style.display = 'none';
                submitBtn.style.display = 'flex';
            }, 5000);
        }, 1800);
    });

    // ===== SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ===== ACTIVE NAV LINK HIGHLIGHT =====
    const sections = document.querySelectorAll('.section, .hero');
    const navLinkItems = document.querySelectorAll('.nav-links a:not(.nav-btn)');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinkItems.forEach(link => {
            link.style.color = '';
            link.style.background = '';
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = '#00D4FF';
                link.style.background = 'rgba(0, 212, 255, 0.08)';
            }
        });
    });
});
