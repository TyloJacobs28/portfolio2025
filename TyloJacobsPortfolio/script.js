// Typed.js effect
let typed = new Typed("#typed", {
    strings: ["Hi, I'm Tylo", "Frontend Developer", "Creative Coder"],
    typeSpeed: 70,
    backSpeed: 40,
    loop: true
});

// Animate on Scroll
AOS.init({
    duration: 1000,
    once: true
});



// Animate on Scroll
AOS.init({
    duration: 1000,
    once: true
});

// "More" button scrolls to next section
document.getElementById("moreBtn").addEventListener("click", function () {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});

window.addEventListener('scroll', function() {
    const navbar = document.querySelector('nav');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});
