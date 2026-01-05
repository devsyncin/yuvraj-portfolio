/* ============================================
   INITIALIZATION
   ============================================ */

   document.addEventListener('DOMContentLoaded', function() {
    initializeMenuToggle();
    initializeScrollTop();
    initializeNavigation();
    initializeFormValidation();
    initializeScrollAnimations();
});

/* ============================================
   MOBILE MENU TOGGLE
   ============================================ */

function initializeMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            navMenu.classList.toggle('active');
        });

        // Close menu when link is clicked
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!e.target.closest('.navbar')) {
                navMenu.classList.remove('active');
            }
        });
    }
}

/* ============================================
   NAVIGATION ACTIVE STATE
   ============================================ */

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    // Add smooth scroll behavior
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    updateActiveLink(href);
                }
            }
        });
    });

    // Update active link on scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section[id]');

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 200) {
                current = '#' + section.getAttribute('id');
            }
        });

        updateActiveLink(current);
    });
}

function updateActiveLink(current) {
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === current) {
            link.classList.add('active');
        }
    });
}

/* ============================================
   SCROLL TO TOP BUTTON
   ============================================ */

function initializeScrollTop() {
    const scrollTop = document.getElementById('scrollTop');

    if (scrollTop) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTop.classList.add('show');
            } else {
                scrollTop.classList.remove('show');
            }
        });

        scrollTop.addEventListener('click', scrollToTop);
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/* ============================================
   FORM VALIDATION & SUBMISSION
   ============================================ */

function initializeFormValidation() {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    // Clear previous errors
    clearFormErrors();

    // Validate form
    let isValid = true;

    if (!name || name.length < 2) {
        showFormError('nameError', 'Please enter a valid name');
        isValid = false;
    }

    if (!isValidEmail(email)) {
        showFormError('emailError', 'Please enter a valid email');
        isValid = false;
    }

    if (!isValidPhone(phone)) {
        showFormError('phoneError', 'Please enter a valid phone number');
        isValid = false;
    }

    if (!subject) {
        showFormError('subjectError', 'Please select a subject');
        isValid = false;
    }

    if (!message || message.length < 10) {
        showFormError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Prepare WhatsApp message
    const formattedMessage = formatWhatsAppMessage(name, email, phone, subject, message);
    
    // WhatsApp number (UPDATE THIS WITH ACTUAL NUMBER)
    const whatsappNumber = '+919921524408';
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${formattedMessage}`;

    try {
        window.open(whatsappURL, '_blank');
        
        setTimeout(() => {
            showFormSuccess('Message sent successfully! Thank you for reaching out.');
            document.getElementById('contactForm').reset();
            
            // Scroll to message
            const formMessage = document.getElementById('formMessage');
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 500);
    } catch (error) {
        showFormMessage('Error opening WhatsApp. Please try again.', 'error');
        console.error('WhatsApp error:', error);
    }
}

function formatWhatsAppMessage(name, email, phone, subject, message) {
    const msg = `*NEW CONTACT FORM SUBMISSION*%0A%0A*Name:* ${encodeURIComponent(name)}%0A*Email:* ${encodeURIComponent(email)}%0A*Phone:* ${encodeURIComponent(phone)}%0A*Subject:* ${encodeURIComponent(subject)}%0A%0A*Message:%0A${encodeURIComponent(message)}%0A%0A----%0ASubmitted via official website`;
    return msg;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[0-9\s\-\+\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function showFormError(fieldId, message) {
    const errorElement = document.getElementById(fieldId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearFormErrors() {
    const errorElements = document.querySelectorAll('.form-error');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}

function showFormSuccess(message) {
    showFormMessage(message, 'success');
}

function showFormMessage(message, type) {
    const messageElement = document.getElementById('formMessage');
    if (messageElement) {
        messageElement.textContent = message;
        messageElement.className = `form-message ${type}`;
        
        setTimeout(() => {
            messageElement.className = 'form-message';
            messageElement.textContent = '';
        }, 5000);
    }
}

/* ============================================
   SCROLL ANIMATIONS
   ============================================ */

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe animation targets
    const animationTargets = document.querySelectorAll(
        '.vision-card, .achievement-card, .gallery-item, .info-card'
    );
    
    animationTargets.forEach((target, index) => {
        target.style.opacity = '0';
        target.style.animationDelay = `${index * 0.1}s`;
        observer.observe(target);
    });
}

/* ============================================
   IMAGE LAZY LOADING
   ============================================ */

function initializeLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => imageObserver.observe(img));
    }
}

document.addEventListener('DOMContentLoaded', initializeLazyLoading);

/* ============================================
   SMOOTH SCROLL FOR ALL ANCHOR LINKS
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href === '') return;
        
        e.preventDefault();
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            updateActiveLink(href);
        }
    });
});

/* ============================================
   FORM INPUT FOCUS EFFECTS
   ============================================ */

document.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.style.transform = 'translateY(-2px)';
    });

    input.addEventListener('blur', function() {
        this.parentElement.style.transform = 'translateY(0)';
    });
});

/* ============================================
   PREVENT DOUBLE FORM SUBMISSION
   ============================================ */

let isFormSubmitting = false;

const originalHandleFormSubmit = handleFormSubmit;
handleFormSubmit = function(e) {
    if (isFormSubmitting) {
        e.preventDefault();
        return;
    }

    isFormSubmitting = true;
    originalHandleFormSubmit(e);
    
    setTimeout(() => {
        isFormSubmitting = false;
    }, 2000);
};

/* ============================================
   WINDOW RESIZE HANDLING
   ============================================ */

let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        const navMenu = document.getElementById('navMenu');
        if (window.innerWidth > 768 && navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }, 250);
});

/* ============================================
   PAGE LOAD PERFORMANCE
   ============================================ */

// Optimize paint performance
if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
        // Defer non-critical initialization
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(item => {
            item.addEventListener('mouseover', function() {
                // Lazy load on hover
            });
        });
    });
}

/* ============================================
   UTILITY FUNCTIONS
   ============================================ */

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        if (!timeout) {
            func(...args);
            timeout = setTimeout(() => {
                timeout = null;
            }, wait);
        }
    };
}

/* ============================================
   ACCESSIBILITY ENHANCEMENTS
   ============================================ */

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile menu on Escape
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }

    // Scroll to top on Home key
    if (e.key === 'Home') {
        scrollToTop();
    }
});

/* ============================================
   PERFORMANCE MONITORING
   ============================================ */

if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log('Page load time:', pageLoadTime, 'ms');
    });
}