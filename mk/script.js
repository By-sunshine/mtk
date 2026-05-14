// Efek Muncul saat Scroll (Reveal Effect)
window.addEventListener('scroll', reveal);

function reveal() {
    var reveals = document.querySelectorAll('.service-card, .hero-text');
    
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var revealTop = reveals[i].getBoundingClientRect().top;
        var revealPoint = 150;

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].style.opacity = "1";
            reveals[i].style.transform = "translateY(0)";
            reveals[i].style.transition = "1s all ease";
        }
    }
}

// Inisialisasi posisi awal untuk animasi
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll('.service-card');
    cards.forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
    });
});