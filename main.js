document.addEventListener('DOMContentLoaded', () => {
    // Reveal Animations
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach((el) => {
        revealObserver.observe(el);
    });

    // Number Counter Animation
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const endValue = parseInt(target.getAttribute('data-target'));
                animateValue(target, 0, endValue, 2000);
                counterObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach((el) => {
        counterObserver.observe(el);
    });

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);

            // Format with + or % based on target
            if (end >= 1000) {
                obj.innerHTML = current.toLocaleString() + '+';
            } else if (obj.innerText.includes('%') || end === 90) {
                obj.innerHTML = current + '%';
            } else {
                obj.innerHTML = current.toLocaleString();
            }

            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Floating Button Hover Effect
    const tgFloat = document.querySelector('.tg-float');
    if (tgFloat) {
        tgFloat.addEventListener('mouseenter', () => {
            tgFloat.style.transform = 'scale(1.1) rotate(5deg)';
        });
        tgFloat.addEventListener('mouseleave', () => {
            tgFloat.style.transform = 'scale(1) rotate(0deg)';
        });
    }
});
