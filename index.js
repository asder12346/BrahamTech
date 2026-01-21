document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
            header.style.height = '60px';
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        } else {
            header.classList.remove('header-scrolled');
            header.style.height = '70px';
            header.style.background = 'rgba(255, 255, 255, 0.8)';
        }
    });

    // 2. Scroll Reveal Animation
    const revealElements = document.querySelectorAll('.section, .cap-card, .gallery-item, .hero-img-card, .feature-visual, .feature-content, .testimonial, .hero-visual');

    // Initial state for reveal
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // 3. Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Hero Image Cluster Animation
    const heroCards = document.querySelectorAll('.hero-img-card');
    heroCards.forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
    });
});