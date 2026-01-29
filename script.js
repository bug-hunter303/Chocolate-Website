document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    const body = document.body;

    // Check for saved user preference, if any, on load of the website
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        if (themeIcon) {
            themeIcon.classList.remove('fa-moon');
            themeIcon.classList.add('fa-sun');
        }
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            body.classList.toggle('light-mode');

            // Toggle Icon
            if (body.classList.contains('light-mode')) {
                themeIcon.classList.remove('fa-moon');
                themeIcon.classList.add('fa-sun');
                localStorage.setItem('theme', 'light');
            } else {
                themeIcon.classList.remove('fa-sun');
                themeIcon.classList.add('fa-moon');
                localStorage.setItem('theme', 'dark');
            }
        });
    }

    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hero Image Sequence Animation
        const canvas = document.getElementById('hero-canvas');
        if (canvas) {
            const context = canvas.getContext('2d');
            const frameCount = 80;
            const currentFrame = index =>
                `Hero%20animation/Smooth_cinematic_transition_1080p_2026012912_${index.toString().padStart(3, '0')}.jpg`;

            const images = [];
            const preloadImages = () => {
                for (let i = 0; i < frameCount; i++) {
                    const img = new Image();
                    img.src = currentFrame(i);
                    images.push(img);
                }
            };

            const imgState = {
                frame: 0
            };

            const drawImage = (index) => {
                if (index >= 0 && index < frameCount) {
                    const img = images[index];
                    if (img.complete) {
                        // Caculate "object-fit: cover" dimensions
                        const canvasRatio = canvas.width / canvas.height;
                        const imgRatio = img.width / img.height;
                        let drawWidth, drawHeight, offsetX, offsetY;

                        if (canvasRatio > imgRatio) {
                            drawWidth = canvas.width;
                            drawHeight = canvas.width / imgRatio;
                            offsetX = 0;
                            offsetY = (canvas.height - drawHeight) / 2;
                        } else {
                            drawWidth = canvas.height * imgRatio;
                            drawHeight = canvas.height;
                            offsetX = (canvas.width - drawWidth) / 2;
                            offsetY = 0;
                        }

                        context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
                    }
                }
            };

            const updateCanvasSize = () => {
                canvas.width = canvas.parentElement.offsetWidth;
                canvas.height = canvas.parentElement.offsetHeight;
                drawImage(imgState.frame);
            };

            window.addEventListener('resize', updateCanvasSize);

            // Animation Loop
            const fps = 20;
            const interval = 1000 / fps;
            let then = Date.now();

            const animate = () => {
                requestAnimationFrame(animate);

                const now = Date.now();
                const delta = now - then;

                if (delta > interval) {
                    then = now - (delta % interval);

                    drawImage(imgState.frame);
                    imgState.frame++;
                    if (imgState.frame >= frameCount) {
                        imgState.frame = 0; // Loop
                    }
                }
            };

            preloadImages();

            // Wait for the first image to load before starting or sizing
            images[0].onload = () => {
                updateCanvasSize();
                animate();
            };
        }
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animates only once
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            if (navLinks) navLinks.classList.remove('active'); // Close mobile menu on click
            if (mobileMenuBtn && mobileMenuBtn.querySelector('i')) {
                mobileMenuBtn.querySelector('i').classList.remove('fa-times');
                mobileMenuBtn.querySelector('i').classList.add('fa-bars');
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
