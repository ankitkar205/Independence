document.addEventListener("DOMContentLoaded", function() {

    // --- SCROLL-BASED STAGGERED ANIMATION ---
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find all animatable children of the grid container
                const parent = entry.target.closest('.grid-container') || entry.target.parentElement;
                const elementsToAnimate = parent.querySelectorAll('.animate-on-scroll');
                
                elementsToAnimate.forEach((el, index) => {
                    el.style.transitionDelay = `${index * 150}ms`;
                    el.classList.add('is-visible');
                });
                
                // Animate the element itself if it's not in a grid
                if (elementsToAnimate.length === 0) {
                     entry.target.classList.add('is-visible');
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    // --- PARTICLES.JS INITIALIZATION ---
    const particlesContainer = document.getElementById('particles-js');
    if (particlesContainer) {
        particlesJS('particles-js', {
            "particles": {
                "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#ffffff" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.5, "random": true, "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false } },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": false },
                "move": { "enable": true, "speed": 1.5, "direction": "top", "random": false, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": { "detect_on": "canvas", "events": { "onhover": { "enable": false }, "onclick": { "enable": false }, "resize": true } },
            "retina_detect": true
        });
    }
});