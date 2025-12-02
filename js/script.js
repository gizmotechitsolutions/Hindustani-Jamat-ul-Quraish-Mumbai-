// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const currentLang = document.getElementById('currentLang');
const languageDropdown = document.getElementById('languageDropdown');
const langOptions = document.querySelectorAll('.lang-option');
const backToTopBtn = document.getElementById('backToTop');
const languageSelector = document.querySelector('.language-selector');

// Mobile Menu Toggle
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menuToggle.classList.toggle('active');
    
    // Change icon
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
});

// Language Selector
currentLang.addEventListener('click', (e) => {
    e.stopPropagation();
    languageSelector.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
    if (!languageSelector.contains(e.target)) {
        languageSelector.classList.remove('active');
    }
});

// Handle language selection
langOptions.forEach(option => {
    option.addEventListener('click', () => {
        const lang = option.getAttribute('data-lang');
        const langName = option.querySelector('span').textContent;
        
        // Update active language
        langOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        
        // Update current language display
        const currentLangText = currentLang.querySelector('span');
        currentLangText.textContent = langName.split(' ')[0];
        
        // Close dropdown
        languageSelector.classList.remove('active');
        
        // Show notification
        showLanguageNotification(langName);
        
        // Store preference in localStorage
        localStorage.setItem('preferredLanguage', lang);
    });
});

// Language Change Notification
function showLanguageNotification(langName) {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.language-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = 'language-notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-check-circle"></i>
            <div>
                <strong>Language changed to ${langName}</strong>
                <p>This is a demo. Full multilingual content coming soon.</p>
            </div>
            <button class="close-notification"><i class="fas fa-times"></i></button>
        </div>
    `;
    
    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .language-notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 5px 20px rgba(0,0,0,0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            border-left: 4px solid var(--primary-color);
            max-width: 350px;
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .notification-content {
            display: flex;
            align-items: flex-start;
            gap: 15px;
            padding: 15px;
        }
        
        .notification-content i.fa-check-circle {
            color: var(--success-color);
            font-size: 20px;
            margin-top: 2px;
        }
        
        .notification-content div {
            flex: 1;
        }
        
        .notification-content strong {
            color: var(--dark-color);
            display: block;
            margin-bottom: 5px;
        }
        
        .notification-content p {
            color: #666;
            font-size: 13px;
            margin: 0;
        }
        
        .close-notification {
            background: none;
            border: none;
            color: #999;
            cursor: pointer;
            font-size: 14px;
            padding: 5px;
            transition: color 0.3s ease;
        }
        
        .close-notification:hover {
            color: var(--danger-color);
        }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    // Add close functionality
    const closeBtn = notification.querySelector('.close-notification');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Back to Top Button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Marquee hover pause
const marquee = document.querySelector('marquee');
if (marquee) {
    marquee.addEventListener('mouseenter', () => {
        marquee.stop();
    });
    
    marquee.addEventListener('mouseleave', () => {
        marquee.start();
    });
}

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input').value;
        
        // Simple validation
        if (email && email.includes('@')) {
            alert('Thank you for subscribing to our newsletter!');
            newsletterForm.reset();
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Set active navigation based on current page
function setActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Load preferred language from localStorage
function loadPreferredLanguage() {
    const preferredLang = localStorage.getItem('preferredLanguage');
    if (preferredLang) {
        const option = document.querySelector(`.lang-option[data-lang="${preferredLang}"]`);
        if (option) {
            option.click();
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    setActiveNav();
    loadPreferredLanguage();
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
            menuToggle.querySelector('i').className = 'fas fa-bars';
        });
    });
    
    // Add current year to copyright
    const yearSpan = document.querySelector('.copyright-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
    
    // Simple form validation for contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for your message! We will contact you soon.');
            contactForm.reset();
        });
    }
});

// Add animation to elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.mission-card, .quick-link-card, .announcement-card').forEach(card => {
    observer.observe(card);
});