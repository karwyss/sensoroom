/* ========================================
   SensoRoom - JavaScript Functions
   Interactive Features & Animations
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ========================================
    // STICKY HEADER
    // ========================================
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // ========================================
    // MOBILE NAVIGATION TOGGLE
    // ========================================
    const navToggle = document.getElementById('navToggle');
    const nav = document.getElementById('nav');
    
    if (navToggle && nav) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            nav.classList.toggle('active');
        });
        
        // Close menu when clicking a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                nav.classList.remove('active');
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
                navToggle.classList.remove('active');
                nav.classList.remove('active');
            }
        });
    }
    
    // ========================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ========================================
    // SCROLL REVEAL ANIMATIONS
    // ========================================
    const revealElements = document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
    
    // ========================================
    // STATISTICS COUNTER ANIMATION
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;
    
    const animateStats = () => {
        if (statsAnimated) return;
        
        const statsSection = document.querySelector('.stats-bar');
        if (!statsSection) return;
        
        const sectionTop = statsSection.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (sectionTop < windowHeight - 100) {
            statsAnimated = true;
            
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                
                const updateCounter = () => {
                    current += step;
                    if (current < target) {
                        stat.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.textContent = target;
                    }
                };
                
                updateCounter();
            });
        }
    };
    
    window.addEventListener('scroll', animateStats);
    animateStats(); // Initial check
    
    // ========================================
    // FAQ ACCORDION
    // ========================================
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', () => {
                const isActive = item.classList.contains('active');
                
                // Close all other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active', !isActive);
            });
        }
    });
    
    // ========================================
    // CONTACT FORM HANDLING
    // ========================================
    const contactForm = document.getElementById('contactForm');
    const successToast = document.getElementById('successToast');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            if (!data.name || !data.email) {
                alert('Proszę wypełnić wymagane pola.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(data.email)) {
                alert('Proszę podać poprawny adres email.');
                return;
            }
            
            // Simulate form submission (in production, send to backend)
            console.log('Form data:', data);
            
            // Show success message
            if (successToast) {
                successToast.classList.add('show');
                
                // Hide toast after 3 seconds
                setTimeout(() => {
                    successToast.classList.remove('show');
                }, 3000);
            }
            
            // Reset form
            this.reset();
        });
    }
    
    // ========================================
    // MODAL CTA FUNCTIONALITY
    // ========================================
    const ctaModal = document.getElementById('ctaModal');
    const modalClose = document.getElementById('modalClose');
    const modalFormBtn = document.getElementById('modalFormBtn');
    
    // Show modal after 10 seconds
    setTimeout(() => {
        if (ctaModal && !sessionStorage.getItem('modalShown')) {
            ctaModal.classList.add('active');
            sessionStorage.setItem('modalShown', 'true');
        }
    }, 10000);
    
    // Close modal
    if (modalClose) {
        modalClose.addEventListener('click', () => {
            ctaModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    if (ctaModal) {
        ctaModal.addEventListener('click', (e) => {
            if (e.target === ctaModal) {
                ctaModal.classList.remove('active');
            }
        });
    }
    
    // Button to open form from modal
    if (modalFormBtn) {
        modalFormBtn.addEventListener('click', (e) => {
            e.preventDefault();
            ctaModal.classList.remove('active');
            
            const contactSection = document.getElementById('kontakt');
            if (contactSection) {
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = contactSection.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // ========================================
    // LAZY LOADING FOR IMAGES
    // ========================================
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // ========================================
    // PARALLAX EFFECT FOR SHAPES
    // ========================================
    const shapes = document.querySelectorAll('.shape');
    
    window.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.02;
            const x = (mouseX - 0.5) * 50 * speed;
            const y = (mouseY - 0.5) * 50 * speed;
            
            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
    
    // ========================================
    // SCROLL TO TOP BUTTON
    // ========================================
    const createScrollTopButton = () => {
        const btn = document.createElement('button');
        btn.className = 'scroll-top-btn';
        btn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        btn.setAttribute('aria-label', 'Wróć do góry');
        document.body.appendChild(btn);
        
        btn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });
        
        return btn;
    };
    
    const scrollTopBtn = createScrollTopButton();
    
    // Add styles for scroll top button
    const style = document.createElement('style');
    style.textContent = `
        .scroll-top-btn {
            position: fixed;
            bottom: 90px;
            right: 20px;
            width: 50px;
            height: 50px;
            background: var(--primary);
            color: var(--white);
            border: none;
            border-radius: var(--radius-full);
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: var(--transition-base);
            z-index: 998;
            box-shadow: var(--shadow-lg);
        }
        
        .scroll-top-btn.visible {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-top-btn:hover {
            background: var(--primary-dark);
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);
    
    // ========================================
    // PHONE NUMBER CLICK TRACKING (Analytics)
    // ========================================
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', () => {
            console.log('Phone number clicked:', link.getAttribute('href'));
            // Add your analytics tracking here
        });
    });
    
    // ========================================
    // FORM FIELD VALIDATION VISUAL FEEDBACK
    // ========================================
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea, .contact-form select');
    
    formInputs.forEach(input => {
        input.addEventListener('blur', () => {
            validateField(input);
        });
        
        input.addEventListener('input', () => {
            if (input.classList.contains('error')) {
                validateField(input);
            }
        });
    });
    
    function validateField(field) {
        const isValid = field.checkValidity();
        
        if (!isValid && field.value !== '') {
            field.classList.add('error');
            field.classList.remove('valid');
        } else if (isValid && field.value !== '') {
            field.classList.remove('error');
            field.classList.add('valid');
        } else {
            field.classList.remove('error', 'valid');
        }
    }
    
    // ========================================
    // ACCESSIBILITY - KEYBOARD NAVIGATION
    // ========================================
    document.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                button.click();
            }
        });
    });
    
    // ========================================
    // PERFORMANCE - REDUCE MOTION FOR PREFERENCES
    // ========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
        document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-scale').forEach(el => {
            el.classList.add('active');
        });
        
        // Disable smooth scroll
        document.documentElement.style.scrollBehavior = 'auto';
    }
    
    console.log('SensoRoom - Strona załadowana pomyślnie');
});

/* ========================================
   SEO OPTIMIZATION FUNCTIONS
   ======================================== */

// Structured Data for Local Business
function addStructuredData() {
    const schema = {
        "@context": "https://schema.org",
        "@type": "MedicalBusiness",
        "name": "SensoRoom - Pracownia rozwoju dziecka",
        "description": "Profesjonalna pracownia rozwoju dziecka oferująca integrację sensoryczną, terapię ręki i zajęcia kreatywne.",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Klecza Dolna",
            "addressRegion": "MA",
            "addressCountry": "PL"
        },
        "telephone": "+48518091409",
        "openingHours": "Mo-Fr 08:00-18:00",
        "priceRange": "$$",
        "areaServed": ["Wadowice", "Andrychów", "Klecza Dolna"],
        "sameAs": [
            "https://facebook.com/sensoroom",
            "https://instagram.com/sensoroom"
        ]
    };
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
}

// Run after DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addStructuredData);
} else {
    addStructuredData();
}