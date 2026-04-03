document.addEventListener("DOMContentLoaded", () => {
    // 0. Custom Brutalist Cursor
    const customCursor = document.getElementById('brutal-cursor');
    if (customCursor) {
        document.addEventListener('mousemove', (e) => {
            customCursor.style.left = `${e.clientX}px`;
            customCursor.style.top = `${e.clientY}px`;
        });
        
        // Dynamic click pop effect
        document.addEventListener('mousedown', () => customCursor.classList.add('cursor-click'));
        document.addEventListener('mouseup', () => customCursor.classList.remove('cursor-click'));
    }

    // 1. Marquee infinitely scrolling text loop logic
    const marquee = document.querySelector('.marquee');
    if (marquee) {
        // Double the content to ensure seamless loop
        marquee.innerHTML += "&nbsp; / &nbsp;" + marquee.innerHTML;
    }

    // 2. Horizontal Scroll Dragging for Projects
    const slider = document.querySelector('.projects-slider');
    let isDown = false;
    let startX;
    let scrollLeft;

    if (slider) {
        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => { isDown = false; });
        slider.addEventListener('mouseup', () => { isDown = false; });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; // Scroll-fast
            slider.scrollLeft = scrollLeft - walk;
        });
    }

    // 3. Dual-Theme System Split layout
    const themeToggle = document.getElementById('hero-theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.remove('theme-mustard');
                document.body.classList.add('theme-skyblue');
            } else {
                document.body.classList.remove('theme-skyblue');
                document.body.classList.add('theme-mustard');
            }
        });
    }

    // 4. Pop-in scale animations on scroll (Intersection Observer)
    const cards = document.querySelectorAll('.brutal-card, .bg-text');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                // Apply a stagger based on index if multiple enter at once
                entry.target.style.animationDelay = `${i * 0.1}s`;
                entry.target.classList.add('animated-stamp');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        // Initial setup for the animation class
        card.style.opacity = '0';
        observer.observe(card);
    });

    // 5. Backend Form Integration
    const leadForm = document.getElementById('lead-form');
    if (leadForm) {
        leadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('lead-submit-btn');
            const feedback = document.getElementById('form-feedback');
            
            btn.innerText = "SENDING...";
            btn.style.opacity = "0.7";

            const payload = {
                name: document.getElementById('lead-name').value,
                email: document.getElementById('lead-email').value,
                phone: document.getElementById('lead-phone').value,
                message: document.getElementById('lead-message').value
            };

            try {
                const response = await fetch('http://localhost:3000/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });
                
                const data = await response.json();
                
                if (response.ok) {
                    feedback.style.color = "var(--c-green)";
                    feedback.innerText = "WE GOT IT! Talk to you soon.";
                    leadForm.reset();
                } else {
                    feedback.style.color = "var(--c-red)";
                    feedback.innerText = data.message || "SOMETHING WENT WRONG!";
                }
            } catch (err) {
                feedback.style.color = "var(--c-red)";
                feedback.innerText = "SERVER IS DOWN! PLEASE EMAIL US.";
            } finally {
                btn.innerText = "SEND IT";
                btn.style.opacity = "1";
            }
        });
    }
});
