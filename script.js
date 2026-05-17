// Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add a slight delay to the outline for smooth effect
    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll('a, button, .skill-item, .project-card, .social-links a');
interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorOutline.style.width = '60px';
        cursorOutline.style.height = '60px';
        cursorOutline.style.backgroundColor = 'rgba(0, 240, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursorOutline.style.width = '40px';
        cursorOutline.style.height = '40px';
        cursorOutline.style.backgroundColor = 'transparent';
    });
});

// Dark/Light Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    htmlEl.classList.toggle('light-mode');
    
    if (htmlEl.classList.contains('light-mode')) {
        themeIcon.classList.remove('bx-sun');
        themeIcon.classList.add('bx-moon');
    } else {
        themeIcon.classList.remove('bx-moon');
        themeIcon.classList.add('bx-sun');
    }
});

// Mobile Menu Toggle
const menuIcon = document.querySelector('.menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    const icon = menuIcon.querySelector('i');
    if (navbar.classList.contains('active')) {
        icon.classList.remove('bx-menu');
        icon.classList.add('bx-x');
    } else {
        icon.classList.remove('bx-x');
        icon.classList.add('bx-menu');
    }
});

// Close menu when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.querySelector('i').classList.remove('bx-x');
        menuIcon.querySelector('i').classList.add('bx-menu');
    });
});

// Sticky Header
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
    
    // Active Nav Link on Scroll
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.navbar a').forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// Typing Text Animation
const typingText = document.querySelector('.typing-text');
const words = ['AI Student', 'Web Designer', 'Graphic Designer', 'Creative Thinker'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000; // Pause at end of word
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
}
// Start typing effect
setTimeout(typeEffect, 1000);

// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero Animations
gsap.from('.greeting', { opacity: 0, y: 30, duration: 1, delay: 0.2 });
gsap.from('.name', { opacity: 0, y: 30, duration: 1, delay: 0.4 });
gsap.from('.title', { opacity: 0, y: 30, duration: 1, delay: 0.6 });
gsap.from('.description', { opacity: 0, y: 30, duration: 1, delay: 0.8 });
gsap.from('.btn-group', { opacity: 0, y: 30, duration: 1, delay: 1 });
gsap.from('.social-links a', { opacity: 0, y: 30, duration: 0.5, stagger: 0.1, delay: 1.2 });
gsap.from('.glow-sphere', { opacity: 0, scale: 0.5, duration: 1.5, delay: 0.5, ease: "elastic.out(1, 0.5)" });

// Scroll Animations for sections
const animateOnScroll = (element, yOffset = 50, duration = 1) => {
    gsap.from(element, {
        scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: yOffset,
        duration: duration,
        stagger: 0.2
    });
};

animateOnScroll('.about-content', 50);
animateOnScroll('.highlight-item', 30);
animateOnScroll('.skill-category', 50);

// Animate Progress Bars
gsap.utils.toArray('.progress').forEach(bar => {
    gsap.to(bar, {
        scrollTrigger: {
            trigger: '.skills',
            start: "top 70%",
        },
        width: bar.getAttribute('data-width'),
        duration: 1.5,
        ease: "power2.out"
    });
});

animateOnScroll('.timeline-item', 50);
animateOnScroll('.edu-card', 50);
animateOnScroll('.project-card', 50);
animateOnScroll('.contact-info', 50);
animateOnScroll('.contact-form', 50);

// Smooth Scroll for anchor links (safeguard)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});
