// ==================== DOM ELEMENTS ====================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const darkModeToggle = document.getElementById('darkModeToggle');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const contactForm = document.getElementById('contactForm');
const progressBars = document.querySelectorAll('.progress-fill');

// ==================== MOBILE MENU TOGGLE ====================
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking on nav links
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ==================== DARK MODE TOGGLE ====================
// Check for saved dark mode preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    darkModeToggle.textContent = '☀️';
}

darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Update button icon
    if (document.body.classList.contains('dark-mode')) {
        darkModeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        darkModeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// ==================== SCROLL TO TOP BUTTON ====================
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== ACTIVE NAV LINK ON SCROLL ====================
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// ==================== SKILL PROGRESS ANIMATION ====================
const animateProgressBars = () => {
    const skillsSection = document.getElementById('skills');
    const skillsPosition = skillsSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.3;
    
    if (skillsPosition < screenPosition) {
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            bar.style.setProperty('--progress-width', progress + '%');
            bar.classList.add('animate');
        });
        
        // Remove event listener after animation
        window.removeEventListener('scroll', animateProgressBars);
    }
};

window.addEventListener('scroll', animateProgressBars);

// ==================== FORM VALIDATION ====================
const validateName = (name) => {
    if (name.trim().length < 2) {
        return 'Name must be at least 2 characters long';
    }
    if (!/^[a-zA-Z\s]+$/.test(name)) {
        return 'Name can only contain letters and spaces';
    }
    return '';
};

const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
};

const validateSubject = (subject) => {
    if (subject.trim().length < 5) {
        return 'Subject must be at least 5 characters long';
    }
    return '';
};

const validateMessage = (message) => {
    if (message.trim().length < 10) {
        return 'Message must be at least 10 characters long';
    }
    return '';
};

const showError = (inputId, errorMessage) => {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId + 'Error');
    
    input.classList.add('error');
    errorElement.textContent = errorMessage;
    errorElement.classList.add('show');
};

const clearError = (inputId) => {
    const input = document.getElementById(inputId);
    const errorElement = document.getElementById(inputId + 'Error');
    
    input.classList.remove('error');
    errorElement.classList.remove('show');
};

// Real-time validation
const inputs = ['name', 'email', 'subject', 'message'];
inputs.forEach(inputId => {
    const input = document.getElementById(inputId);
    
    input.addEventListener('blur', () => {
        let error = '';
        
        switch(inputId) {
            case 'name':
                error = validateName(input.value);
                break;
            case 'email':
                error = validateEmail(input.value);
                break;
            case 'subject':
                error = validateSubject(input.value);
                break;
            case 'message':
                error = validateMessage(input.value);
                break;
        }
        
        if (error) {
            showError(inputId, error);
        } else {
            clearError(inputId);
        }
    });
    
    input.addEventListener('input', () => {
        if (input.classList.contains('error')) {
            clearError(inputId);
        }
    });
});

// ==================== FORM SUBMISSION ====================
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;
    
    // Validate all fields
    let hasErrors = false;
    
    const nameError = validateName(name);
    if (nameError) {
        showError('name', nameError);
        hasErrors = true;
    }
    
    const emailError = validateEmail(email);
    if (emailError) {
        showError('email', emailError);
        hasErrors = true;
    }
    
    const subjectError = validateSubject(subject);
    if (subjectError) {
        showError('subject', subjectError);
        hasErrors = true;
    }
    
    const messageError = validateMessage(message);
    if (messageError) {
        showError('message', messageError);
        hasErrors = true;
    }
    
    // If no errors, show success message
    if (!hasErrors) {
        const successMessage = document.getElementById('formSuccess');
        successMessage.classList.add('show');
        
        // Store form data in memory (not localStorage as per instructions)
        const formData = {
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: new Date().toISOString()
        };
        
        console.log('Form submitted successfully:', formData);
        
        // Reset form
        contactForm.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
    }
});

// ==================== SMOOTH SCROLL FOR NAVIGATION ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
        }
    });
}, observerOptions);

// Observe elements for animation
const animateElements = document.querySelectorAll('.skill-card, .project-card, .about-text, .contact-form');
animateElements.forEach(el => observer.observe(el));

// Add fadeInUp animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ==================== TYPING EFFECT FOR HERO SUBTITLE ====================
const heroSubtitle = document.querySelector('.hero-subtitle');
const subtitles = [
    'Web Developer & Creative Designer',
    'Frontend Specialist',
    'UI/UX Enthusiast',
    'Problem Solver'
];
let subtitleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 100;

function typeEffect() {
    const currentSubtitle = subtitles[subtitleIndex];
    
    if (isDeleting) {
        heroSubtitle.textContent = currentSubtitle.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50;
    } else {
        heroSubtitle.textContent = currentSubtitle.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100;
    }
    
    if (!isDeleting && charIndex === currentSubtitle.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        subtitleIndex = (subtitleIndex + 1) % subtitles.length;
        typingSpeed = 500; // Pause before typing next
    }
    
    setTimeout(typeEffect, typingSpeed);
}

// Start typing effect after page load
window.addEventListener('load', () => {
    setTimeout(typeEffect, 1000);
});

// ==================== PROJECT CARDS HOVER EFFECT ====================
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== HEADER SCROLL EFFECT ====================
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        header.style.boxShadow = 'none';
    } else {
        header.style.boxShadow = 'var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

// ==================== CONSOLE MESSAGE ====================
console.log('%c👋 Welcome to Anuradha Dwivedi\'s Portfolio!', 
    'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%c🚀 Built with HTML, CSS, and JavaScript', 
    'color: #8b5cf6; font-size: 14px;');
console.log('%c💼 Looking for opportunities? Let\'s connect!', 
    'color: #ec4899; font-size: 14px;');

// ==================== PAGE LOAD ANIMATION ====================
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});