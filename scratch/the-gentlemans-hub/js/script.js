// The Gentleman's Hub - Enhanced JavaScript
// Modern animations and interactive features

// ===== Smooth Scrolling & Navigation =====
document.addEventListener('DOMContentLoaded', function () {
    // Smooth scroll for anchor links
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const headerOffset = 80;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ===== Header Scroll Effects =====
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add 'scrolled' class when scrolling
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ===== Scroll Animation Observer =====
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const animateOnScroll = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const elementsToAnimate = document.querySelectorAll('.service-card, .feature-item, .about-content > div, .contact-item');
    elementsToAnimate.forEach(element => {
        element.classList.add('fade-in-element');
        animateOnScroll.observe(element);
    });

    // ===== Service Card Interactive Effects =====
    const serviceCards = document.querySelectorAll('.service-card');

    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            // Add subtle tilt effect based on mouse position
            this.addEventListener('mousemove', handleMouseMove);
        });

        card.addEventListener('mouseleave', function () {
            this.removeEventListener('mousemove', handleMouseMove);
            this.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    });

    function handleMouseMove(e) {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;

        card.style.transform = `translateY(-15px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    }

    // ===== Parallax Effect for Hero Section =====
    const hero = document.querySelector('.hero');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;

        if (hero) {
            hero.style.backgroundPositionY = `${scrolled * parallaxSpeed}px`;
        }
    });

    // ===== Number Counter Animation (for future stats) =====
    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // ===== CTA Button Ripple Effect =====
    const ctaButtons = document.querySelectorAll('.cta-button');

    ctaButtons.forEach(button => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });

    // ===== Lazy Loading for Future Images =====
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => imageObserver.observe(img));
    }

    // ===== Add loading animation complete =====
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);

    // ===== Active Navigation Link Highlighting =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ===== Console Welcome Message =====
    console.log('%c🎩 Welcome to The Gentleman\'s Hub! 💈',
        'font-size: 20px; font-weight: bold; color: #d4af37; background: #1a1a1a; padding: 10px;');
    console.log('%cMuchatha\'s Premier Modern Barber Experience',
        'font-size: 14px; color: #e0e0e0;');

    // ===== Gallery Items Animation =====
    const galleryItems = document.querySelectorAll('.gallery-item');
    if (galleryItems.length > 0) {
        galleryItems.forEach(item => {
            item.classList.add('fade-in-element');
            animateOnScroll.observe(item);
        });
    }

    // ===== Booking Form Validation =====
    const bookingForm = document.getElementById('bookingForm');

    if (bookingForm) {
        // Set minimum date to today
        const dateInput = document.getElementById('date');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.setAttribute('min', today);
        }

        // Real-time validation for phone number
        const phoneInput = document.getElementById('phone');
        if (phoneInput) {
            phoneInput.addEventListener('input', function (e) {
                let value = e.target.value.replace(/\D/g, '');
                if (value.startsWith('254')) {
                    value = value.substring(0, 12);
                } else if (value.startsWith('0')) {
                    value = value.substring(0, 10);
                }
                e.target.value = value;
                validateField(e.target);
            });
        }

        // Add real-time validation for all fields
        const formInputs = bookingForm.querySelectorAll('input, select, textarea');
        formInputs.forEach(input => {
            input.addEventListener('blur', function () {
                validateField(this);
            });

            input.addEventListener('input', function () {
                if (this.classList.contains('error')) {
                    validateField(this);
                }
            });
        });

        // Form submission
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            // Validate all fields
            let isValid = true;
            formInputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });

            if (isValid) {
                // Get form data
                const formData = {
                    name: document.getElementById('name').value,
                    phone: document.getElementById('phone').value,
                    date: document.getElementById('date').value,
                    time: document.getElementById('time').value,
                    service: document.getElementById('service').value,
                    message: document.getElementById('message').value
                };

                // Create WhatsApp message
                const whatsappMessage = encodeURIComponent(
                    `Hi! I'd like to book an appointment:\n\n` +
                    `Name: ${formData.name}\n` +
                    `Phone: ${formData.phone}\n` +
                    `Date: ${formData.date}\n` +
                    `Time: ${formData.time}\n` +
                    `Service: ${formData.service}\n` +
                    `${formData.message ? 'Notes: ' + formData.message : ''}`
                );

                // Show success message
                const successMessage = document.createElement('div');
                successMessage.style.cssText = `
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    background: rgba(26, 26, 26, 0.95);
                    backdrop-filter: blur(10px);
                    padding: 3rem;
                    border-radius: 20px;
                    border: 2px solid #d4af37;
                    box-shadow: 0 10px 40px rgba(212, 175, 55, 0.5);
                    z-index: 10000;
                    text-align: center;
                    max-width: 500px;
                `;
                successMessage.innerHTML = `
                    <div style="font-size: 3rem; margin-bottom: 1rem;">✅</div>
                    <h3 style="color: #d4af37; margin-bottom: 1rem; font-size: 1.8rem;">Booking Submitted!</h3>
                    <p style="color: #e0e0e0; margin-bottom: 2rem;">We'll confirm your appointment shortly.</p>
                    <button id="sendWhatsApp" class="cta-button" style="margin-right: 1rem;">
                        Send to WhatsApp
                    </button>
                    <button id="closeSuccess" class="cta-button" style="background: transparent; color: #d4af37;">
                        Close
                    </button>
                `;

                document.body.appendChild(successMessage);

                // WhatsApp button handler
                document.getElementById('sendWhatsApp').addEventListener('click', () => {
                    window.open(`https://wa.me/254XXXXXXXXX?text=${whatsappMessage}`, '_blank');
                    document.body.removeChild(successMessage);
                    bookingForm.reset();
                });

                // Close button handler
                document.getElementById('closeSuccess').addEventListener('click', () => {
                    document.body.removeChild(successMessage);
                    bookingForm.reset();
                });

                // Auto-close after 10 seconds
                setTimeout(() => {
                    if (document.body.contains(successMessage)) {
                        document.body.removeChild(successMessage);
                        bookingForm.reset();
                    }
                }, 10000);
            }
        });
    }

    // Field validation function
    function validateField(field) {
        const errorElement = field.parentElement.querySelector('.error-message');
        let isValid = true;
        let errorMessage = '';

        // Required field check
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Phone number validation
        if (field.type === 'tel' && field.value) {
            const phoneRegex = /^(254|0)[17]\d{8}$/;
            if (!phoneRegex.test(field.value.replace(/\s/g, ''))) {
                isValid = false;
                errorMessage = 'Enter a valid Kenyan phone number';
            }
        }

        // Date validation
        if (field.type === 'date' && field.value) {
            const selectedDate = new Date(field.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Please select a future date';
            }
        }

        // Update error display
        if (errorElement) {
            errorElement.textContent = errorMessage;
        }

        if (isValid) {
            field.classList.remove('error');
        } else {
            field.classList.add('error');
        }

        return isValid;
    }
});

// ===== Preloader (optional for future use) =====
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 300);
    }
});
