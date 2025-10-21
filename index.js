

function scrollToSection(sectionId) {
    var targetSection = document.getElementById(sectionId);
    var topOffset = targetSection.getBoundingClientRect().top;
    window.scrollBy({ 
        top: topOffset,
        behavior: 'smooth'
    });
