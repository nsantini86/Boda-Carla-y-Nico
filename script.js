// --- COUNTDOWN LOGIC ---
const weddingDate = new Date("December 20, 2026 21:00:00").getTime();

const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    document.getElementById("days").innerHTML = days < 10 ? '0' + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? '0' + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? '0' + minutes : minutes;

    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "¡HOY ES EL DÍA!";
    }
}, 1000);


// --- ACCORDION LOGIC ---
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', function() {
        const accordionItem = this.parentElement;
        accordionItem.classList.toggle('active');
        
        // Cierra los otros acordeones si están abiertos
        accordionHeaders.forEach(otherHeader => {
            if (otherHeader !== header) {
                otherHeader.parentElement.classList.remove('active');
            }
        });
    });
});


// --- SCROLL REVEAL EFFECT ---
const sections = document.querySelectorAll('.section-reveal');

const checkReveal = () => {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        const screenCenter = window.innerHeight / 1.1; // Ajusta para cuando aparece

        if (sectionTop < screenCenter) {
            section.classList.add('active');
        } else {
            // Opcional: Descomenta para que se oculten al subir
            // section.classList.remove('active');
        }
    });
};

window.addEventListener('scroll', checkReveal);
window.addEventListener('load', checkReveal); // Para cargar al inicio