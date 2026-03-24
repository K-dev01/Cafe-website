// Sticky Navbar
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Smooth scroll for navbar links and buttons
document.querySelectorAll(".nav-link, .button").forEach(link => {
    if(link.getAttribute("href") && link.getAttribute("href").startsWith("#")) {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId === '#') return;
            const targetSection = document.querySelector(targetId);
            if(targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
            }
            // Close mobile menu if open
            if(typeof navMenu !== 'undefined' && navMenu.classList.contains("active")) {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            }
        });
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if(hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navMenu.classList.toggle("active");
    });
}

// Contact form message (basic feedback)
const form = document.querySelector(".contact-form");
if(form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        
        // Change button text temporarily
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = "Sending...";
        
        setTimeout(() => {
            alert("Thank you for contacting Cute Cafe! ☕ We’ll get back to you soon!");
            form.reset();
            btn.innerText = originalText;
        }, 800);
    });
}

// Scroll Reveal Animation via IntersectionObserver
const revealElements = document.querySelectorAll('.hero-details, .hero-image-wrapper, .section-title, .about-details, .about-image-wrapper, .menu-card, .rating-card, .gallery-grid img, .contact-form');
// Initialize classes
revealElements.forEach(el => el.classList.add('reveal'));

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function(entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return;
        } else {
            entry.target.classList.add('active');
            // Unobserve after revealing for a single-time trigger effect
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

revealElements.forEach(el => revealOnScroll.observe(el));
