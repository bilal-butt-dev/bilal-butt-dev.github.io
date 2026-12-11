
// Select all navigation links
const navLinks = document.querySelectorAll('.nav-links a');

// Select all portfolio sections
const sections = document.querySelectorAll('section');

// Detect which section is visible
window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 150) {
            currentSection = section.getAttribute('id');
        }

    });

    // Highlight the active navigation link
    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }

    });

});
