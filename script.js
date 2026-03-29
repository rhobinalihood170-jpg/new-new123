document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. Loading Screen & Counter
    // ==========================================
    const loader = document.getElementById("loader");
    const counterBody = document.querySelector("body");
    const counterText = document.getElementById("loader-counter");
    const progressLine = document.getElementById("progress");

    let count = 0;
    const duration = 3000; // 3 seconds
    const intervalTime = duration / 100;
    
    const countInterval = setInterval(() => {
        count++;
        counterText.textContent = count;
        progressLine.style.width = count + "%";

        if (count >= 100) {
            clearInterval(countInterval);
            setTimeout(() => {
                loader.style.opacity = "0";
                loader.style.visibility = "hidden";
                counterBody.classList.remove("loading-state");
                // Trigger initial animations
                triggerScrollAnimations();
            }, 500); // Small delay after hitting 100%
        }
    }, intervalTime);


    // ==========================================
    // 2. Navigation & Mobile Menu
    // ==========================================
    const navbar = document.getElementById("navbar");
    const hamburger = document.querySelector(".hamburger");
    const navLinks = document.querySelector(".nav-links");
    const navItems = document.querySelectorAll(".nav-links li a");

    // Sticky Navbar
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        const icon = hamburger.querySelector("i");
        if (navLinks.classList.contains("active")) {
            icon.classList.remove("fa-bars");
            icon.classList.add("fa-times");
        } else {
            icon.classList.remove("fa-times");
            icon.classList.add("fa-bars");
        }
    });

    // Close mobile menu on link click
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navLinks.classList.remove("active");
            hamburger.querySelector("i").classList.remove("fa-times");
            hamburger.querySelector("i").classList.add("fa-bars");
        });
    });


    // ==========================================
    // 3. Stats Counter Animation
    // ==========================================
    const statsSection = document.getElementById("stats");
    const statNumbers = document.querySelectorAll(".stat-number");
    let hasCounted = false;

    const runCounters = () => {
        statNumbers.forEach(stat => {
            const target = +stat.getAttribute("data-target");
            const duration = 2000; // 2 sec
            const increment = target / (duration / 20);
            
            let current = 0;
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.innerText = Math.ceil(current);
                    setTimeout(updateCounter, 20);
                } else {
                    stat.innerText = target + "+";
                }
            };
            updateCounter();
        });
    };

    // Use Intersection Observer for stats
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !hasCounted) {
            runCounters();
            hasCounted = true;
        }
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }


    // ==========================================
    // 4. Scroll Reveal Animations
    // ==========================================
    const revealElements = document.querySelectorAll(".reveal-text, .fade-in-up");

    const triggerScrollAnimations = () => {
        const windowHeight = window.innerHeight;
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", triggerScrollAnimations);


    // ==========================================
    // 5. AJAX Form Submission (FormSubmit)
    // ==========================================
    const contactForm = document.getElementById("contactForm");
    const submitBtn = contactForm.querySelector("button[type='submit']");
    const originalBtnText = submitBtn.innerHTML;

    contactForm.addEventListener("submit", function(e) {
        e.preventDefault();
        
        // Change button state
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        const formData = new FormData(contactForm);
        
        fetch("https://formsubmit.co/ajax/abdullahhanif7875@gmail.com", {
            method: "POST",
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Success State
                submitBtn.innerHTML = 'Message Sent! <i class="fas fa-check"></i>';
                submitBtn.style.background = "#25D366";
                submitBtn.style.color = "#fff";
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.innerHTML = originalBtnText;
                    submitBtn.style.background = "";
                    submitBtn.style.color = "";
                    submitBtn.disabled = false;
                }, 5000);
            } else {
                throw new Error("Form Error");
            }
        })
        .catch(error => {
            // Error State
            submitBtn.innerHTML = 'Error Sending. Try Again <i class="fas fa-times"></i>';
            submitBtn.style.background = "#ff4d4d";
            
            setTimeout(() => {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.style.background = "";
                submitBtn.style.color = "";
                submitBtn.disabled = false;
            }, 3000);
        });
    });

});
