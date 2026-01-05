/* ============================================
   DOCUMENT READY & INITIALIZATION
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    initializeMenuToggle();
    initializeScrollTop();
    initializeNavigation();
    initializeFormValidation();
});

/* ============================================
   MOBILE MENU TOGGLE
   ============================================ */

function initializeMenuToggle() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

/* ============================================
   NAVIGATION ACTIVE STATE
   ============================================ */

function initializeNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a');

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
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

/* ============================================
   SCROLL TO TOP BUTTON
   ============================================ */

function initializeScrollTop() {
    const scrollTop = document.getElementById('scrollTop');

    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTop.classList.add('show');
        } else {
            scrollTop.classList.remove('show');
        }
    });
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/* ============================================
   FORM VALIDATION & WHATSAPP INTEGRATION
   ============================================ */

function initializeFormValidation() {
    const complaintText = document.getElementById('complaintText');

    if (complaintText) {
        complaintText.addEventListener('input', function() {
            // Clear any previous messages
            const complaintMessage = document.getElementById('complaintMessage');
            if (complaintMessage) {
                complaintMessage.classList.remove('success');
            }
        });
    }
}

function sendWhatsApp() {
    const complaintText = document.getElementById('complaintText');
    const complaintMessage = document.getElementById('complaintMessage');

    // Validate input
    if (!complaintText.value.trim()) {
        showMessage('Please enter your concern or suggestion', false);
        complaintText.focus();
        return;
    }

    // Validate minimum length
    if (complaintText.value.trim().length < 10) {
        showMessage('Please provide at least 10 characters', false);
        complaintText.focus();
        return;
    }

    // Get the message
    const message = complaintText.value.trim();
    
    // Format the message with context
    const formattedMessage = `*CONCERN/SUGGESTION FROM WEBSITE*%0A%0A${encodeURIComponent(message)}%0A%0A----%0ASubmitted via official website`;

    // Replace with actual WhatsApp number - UPDATE THIS WITH REAL CONTACT
    const whatsappNumber = '919999999999'; // Format: country code + number without +
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${formattedMessage}`;

    // Open WhatsApp
    try {
        window.open(whatsappURL, '_blank');
        
        // Clear form and show success message
        setTimeout(() => {
            complaintText.value = '';
            showMessage('Your concern has been sent successfully via WhatsApp!', true);
            
            // Scroll to message
            complaintMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hide message after 5 seconds
            setTimeout(() => {
                complaintMessage.classList.remove('success');
            }, 5000);
        }, 500);
    } catch (error) {
        showMessage('Error opening WhatsApp. Please try again.', false);
        console.error('WhatsApp error:', error);
    }
}

function showMessage(text, isSuccess) {
    const complaintMessage = document.getElementById('complaintMessage');
    
    complaintMessage.textContent = text;
    
    if (isSuccess) {
        complaintMessage.classList.add('success');
        complaintMessage.style.backgroundColor = '#d4edda';
        complaintMessage.style.color = '#155724';
        complaintMessage.style.borderColor = '#c3e6cb';
        complaintMessage.style.border = '1px solid #c3e6cb';
    } else {
        complaintMessage.classList.remove('success');
        complaintMessage.style.backgroundColor = '#f8d7da';
        complaintMessage.style.color = '#721c24';
        complaintMessage.style.borderColor = '#f5c6cb';
        complaintMessage.style.border = '1px solid #f5c6cb';
    }
    
    complaintMessage.style.display = 'block';
    complaintMessage.style.padding = '15px';
    complaintMessage.style.borderRadius = '8px';
    complaintMessage.style.marginTop = '20px';
    complaintMessage.style.fontWeight = '600';
}

/* ============================================
   SMOOTH SCROLL ENHANCEMENT
   ============================================ */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        if (href === '#' || href === '') return;
        
        e.preventDefault();
        
        const targetElement = document.querySelector(href);
        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Adjust for navbar height
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

/* ============================================
   GALLERY HOVER EFFECTS ENHANCEMENT
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'all 0.3s ease';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
});

/* ============================================
   LAZY LOADING FOR IMAGES (WHEN IMAGES ARE ADDED)
   ============================================ */

// This function will work once you add actual images
function initializeLazyLoading() {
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
}

// Call when DOM is ready
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

/* ============================================
   ANIMATION ON SCROLL
   ============================================ */

function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all cards
    const cards = document.querySelectorAll('.vision-card, .achievement-card, .gallery-item, .about-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

document.addEventListener('DOMContentLoaded', initializeScrollAnimations);

/* ============================================
   FORM ENHANCEMENT - PREVENT MULTIPLE SUBMISSIONS
   ============================================ */

let isSubmitting = false;

function sendWhatsApp() {
    if (isSubmitting) {
        return; // Prevent multiple submissions
    }

    const complaintText = document.getElementById('complaintText');
    const complaintMessage = document.getElementById('complaintMessage');

    // Validate input
    if (!complaintText.value.trim()) {
        showMessage('Please enter your concern or suggestion', false);
        complaintText.focus();
        return;
    }

    // Validate minimum length
    if (complaintText.value.trim().length < 10) {
        showMessage('Please provide at least 10 characters', false);
        complaintText.focus();
        return;
    }

    isSubmitting = true;

    // Get the message
    const message = complaintText.value.trim();
    
    // Format the message with context
    const formattedMessage = `*CONCERN/SUGGESTION FROM WEBSITE*%0A%0A${encodeURIComponent(message)}%0A%0A----%0ASubmitted via official website`;

    // UPDATE THIS WITH ACTUAL WHATSAPP NUMBER
    // Format: country code + number without + (e.g., 919999999999 for +91 9999999999)
    const whatsappNumber = '919999999999';
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${formattedMessage}`;

    // Open WhatsApp
    try {
        window.open(whatsappURL, '_blank');
        
        // Clear form and show success message
        setTimeout(() => {
            complaintText.value = '';
            showMessage('Your concern has been sent successfully via WhatsApp!', true);
            
            // Scroll to message
            complaintMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hide message after 5 seconds
            setTimeout(() => {
                complaintMessage.classList.remove('success');
                isSubmitting = false;
            }, 5000);
        }, 500);
    } catch (error) {
        showMessage('Error opening WhatsApp. Please try again.', false);
        console.error('WhatsApp error:', error);
        isSubmitting = false;
    }
}

/* ============================================
   WINDOW RESIZE HANDLING
   ============================================ */

let resizeTimer;

window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        // Adjust any responsive elements if needed
        const navMenu = document.getElementById('navMenu');
        if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
        }
    }, 250);
});

/* ============================================
   PERFORMANCE OPTIMIZATION - DEBOUNCE SCROLL
   ============================================ */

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

// Apply debounce to scroll event if needed
const scrollHandler = debounce(function() {
    // Handle scroll events
}, 100);

window.addEventListener('scroll', scrollHandler);