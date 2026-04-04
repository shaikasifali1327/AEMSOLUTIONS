document.addEventListener("DOMContentLoaded", () => {
    // Mobile Hamburger Menu Setup
    const hamburger = document.getElementById("hamburger");
    const navRight = document.getElementById("nav-right");
    
    if (hamburger && navRight) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navRight.classList.toggle("active");
        });

        // Close menu when clicking a link
        document.querySelectorAll(".nav-right a").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navRight.classList.remove("active");
            });
        });
    }

    // Theme Toggle Setup
    const themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
        // Set initial state based on body class
        themeToggle.checked = document.body.classList.contains("theme-skyblue");
        
        themeToggle.addEventListener("change", (e) => {
            if (e.target.checked) {
                document.body.classList.remove("theme-mustard");
                document.body.classList.add("theme-skyblue");
            } else {
                document.body.classList.remove("theme-skyblue");
                document.body.classList.add("theme-mustard");
            }
        });
    }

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

    // 5. Backend Form Integration (Formspree AJAX)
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
                // Formspree API Endpoint
                const formspreeEndpoint = 'https://formspree.io/f/xaqllogk';
                
                const response = await fetch(formspreeEndpoint, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });
                
                if (response.ok) {
                    feedback.style.color = "var(--c-green)";
                    feedback.innerText = "WE GOT IT! Your message was sent successfully.";
                    leadForm.reset();
                } else {
                    const data = await response.json();
                    feedback.style.color = "var(--c-red)";
                    if (data.hasOwnProperty('errors')) {
                        feedback.innerText = data.errors.map(error => error.message).join(", ");
                    } else {
                        feedback.innerText = "SOMETHING WENT WRONG!";
                    }
                }
            } catch (err) {
                feedback.style.color = "var(--c-red)";
                feedback.innerText = "COULD NOT CONNECT. CHECK YOUR INTERNET.";
            } finally {
                btn.innerText = "SEND IT";
                btn.style.opacity = "1";
            }
        });
    }
});


/* --- Team Testimonial Slider Logic --- */
document.addEventListener('DOMContentLoaded', () => {
  const sliderWrapper = document.getElementById('team-slider-wrapper');
  if (!sliderWrapper) return;

  const teamData = [
    {
      id: 1,
      name: "Sk. Asif Ali",
      role: "Frontend Developer & UI/UX Designer",
      bio: "Crafting beautiful and functional user experiences.",
      image: "assets/asif_snow.jpg",
      colorClass: "text-red",
      ig: "https://www.instagram.com/asiffff__27?igsh=a2kwN2pmbGVmd3R0",
      igName: "@asiffff_27",
      in: "https://www.linkedin.com/in/asif-ali-shaik-24309a325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      inName: "asif-ali-shaik"
    },
    {
      id: 2,
      name: "S. Enosh",
      role: "Backend Developer",
      bio: "Building robust and scalable backend systems.",
      image: "assets/enosh_suit.jpg",
      colorClass: "text-purple",
      ig: "https://www.instagram.com/enosh_55?igsh=MWt6NGhjaXkzejUxNQ==",
      igName: "@enosh_55",
      in: "https://www.linkedin.com/in/savara-enosh?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      inName: "savara-enosh"
    },
    {
      id: 3,
      name: "S. Manikanta",
      role: "Project Manager",
      bio: "Ensuring timely delivery and project success.",
      image: "https://th.bing.com/th/id/OIP.OmBLyKbo8iixJ2SeS12xxwHaE7?w=626&h=417&rs=1&pid=ImgDetMain",
      colorClass: "text-green",
      ig: "https://www.instagram.com/_itz_me_mani___?igsh=eXJyM3FzbHdweW9k",
      igName: "@_itz_me_mani___",
      in: "https://www.linkedin.com/in/sidda-manikanta?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      inName: "sidda-manikanta"
    }
  ];

  let currentIndex = 0;
  let direction = 'right';
  let isAnimating = false;

  const mainImage = document.getElementById('slider-main-image');
  const textWrapper = document.getElementById('slider-text-wrapper');
  const countEl = document.getElementById('slider-count');
  const roleEl = document.getElementById('slider-role');
  const nameEl = document.getElementById('slider-name');
  const bioEl = document.getElementById('slider-bio');
  const igEl = document.getElementById('slider-ig');
  const inEl = document.getElementById('slider-in');
  const thumbs = document.querySelectorAll('.thumb-btn');

  const updateUI = () => {
    if (isAnimating) return;
    isAnimating = true;

    const data = teamData[currentIndex];
    
    // Animate out
    mainImage.classList.remove('slide-active');
    textWrapper.classList.remove('text-active');
    
    if (direction === 'right') {
      mainImage.classList.add('slide-hidden-left');
      textWrapper.classList.add('text-hidden-left');
    } else {
      mainImage.classList.add('slide-hidden-right');
      textWrapper.classList.add('text-hidden-right');
    }

    // Wait for exit transition
    setTimeout(() => {
      // Swap content
      mainImage.src = data.image;
      roleEl.textContent = data.role;
      roleEl.className = `slider-role ${data.colorClass}`;
      nameEl.textContent = data.name;
      bioEl.textContent = `"${data.bio}"`;
      countEl.textContent = `0${currentIndex + 1} / 0${teamData.length}`;
      if(igEl) {
        igEl.href = data.ig;
        const igName = document.getElementById('slider-ig-name');
        if (igName) igName.textContent = data.igName;
      }
      if(inEl) {
        inEl.href = data.in;
        const inName = document.getElementById('slider-in-name');
        if (inName) inName.textContent = data.inName;
      }

      // Instantly position elements on the opposite side for entry
      mainImage.classList.remove('slide-hidden-right', 'slide-hidden-left');
      textWrapper.classList.remove('text-hidden-right', 'text-hidden-left');
      
      if (direction === 'right') {
        mainImage.classList.add('slide-hidden-right');
        textWrapper.classList.add('text-hidden-right');
      } else {
        mainImage.classList.add('slide-hidden-left');
        textWrapper.classList.add('text-hidden-left');
      }

      // Force layout recalculation
      void mainImage.offsetWidth;

      // Animate entry to center
      mainImage.classList.remove('slide-hidden-left', 'slide-hidden-right');
      textWrapper.classList.remove('text-hidden-left', 'text-hidden-right');
      mainImage.classList.add('slide-active');
      textWrapper.classList.add('text-active');

      setTimeout(() => {
        isAnimating = false;
      }, 600);
    }, 400); // 400ms out-animation duration

    // Update active thumb styling
    thumbs.forEach(btn => {
      btn.classList.remove('active');
      if (parseInt(btn.dataset.index) === currentIndex) {
        btn.classList.add('active');
      }
    });
  };

  document.getElementById('slider-next').addEventListener('click', () => {
    direction = 'right';
    currentIndex = (currentIndex + 1) % teamData.length;
    updateUI();
  });

  document.getElementById('slider-prev').addEventListener('click', () => {
    direction = 'left';
    currentIndex = (currentIndex - 1 + teamData.length) % teamData.length;
    updateUI();
  });

  thumbs.forEach(btn => {
    btn.addEventListener('click', () => {
      const clickedIndex = parseInt(btn.dataset.index);
      if (clickedIndex === currentIndex) return;
      direction = clickedIndex > currentIndex ? 'right' : 'left';
      currentIndex = clickedIndex;
      updateUI();
    });
  });
});
