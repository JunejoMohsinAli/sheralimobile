// Initialize AOS
AOS.init({
    duration: 1000,
    once: true
});

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar Scroll Effect
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

mobileBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileBtn.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.classList.remove('bi-list');
        icon.classList.add('bi-x-lg');
    } else {
        icon.classList.remove('bi-x-lg');
        icon.classList.add('bi-list');
    }
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.remove('bi-x-lg');
        icon.classList.add('bi-list');
    });
});

// Custom Carousel Logic
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next-btn');
const prevButton = document.querySelector('.prev-btn');
const dotsContainer = document.querySelector('.carousel-dots');

// Create dots
slides.forEach((_, index) => {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (index === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);
    
    dot.addEventListener('click', () => {
        moveToSlide(index);
    });
});

const dots = Array.from(dotsContainer.children);
let currentSlideIndex = 0;

function moveToSlide(index) {
    if (index < 0) index = slides.length - 1;
    if (index >= slides.length) index = 0;
    
    track.style.transform = `translateX(-${index * 100}%)`;
    
    dots[currentSlideIndex].classList.remove('active');
    dots[index].classList.add('active');
    
    currentSlideIndex = index;
}

nextButton.addEventListener('click', () => {
    moveToSlide(currentSlideIndex + 1);
});

prevButton.addEventListener('click', () => {
    moveToSlide(currentSlideIndex - 1);
});

// Auto-play carousel
setInterval(() => {
    moveToSlide(currentSlideIndex + 1);
}, 5000);

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            // Account for fixed header
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});
