// Smooth Scroll to Section
function scrollToSection(id) {
    const element = document.getElementById(id);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Reveal Elements on Scroll
function revealOnScroll() {
    const elements = document.querySelectorAll('.reveal');
    elements.forEach(el => {
        let rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 50) {
            el.classList.add('visible');
        }
    });
}

// Scroll and Load Events
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Toggle Product Card Expansion
function toggleExpand(el) {
    if (el.classList.contains('expanded')) {
        el.classList.remove('expanded');
    } else {
        // Remove 'expanded' from all other products first
        document.querySelectorAll('.product').forEach(card => {
            card.classList.remove('expanded');
        });
        el.classList.add('expanded');
    }
}