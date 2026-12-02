document.addEventListener("DOMContentLoaded", function () {

    // MENÚ RESPONSIVE
    const menuButton = document.querySelector(".menu-toggle");
    const navbar = document.querySelector(".navbar");

    if (menuButton && navbar) {
        menuButton.addEventListener("click", function () {
            const abierto = navbar.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", abierto);
        });
    }

    // SLIDERS
    document.querySelectorAll(".slider").forEach(function (slider) {

        const slides = slider.querySelectorAll(".slide");
        const prev = slider.querySelector(".prev");
        const next = slider.querySelector(".next");

        if (slides.length < 2) return;

        let current = 0;
        let timer;

        function showSlide(index) {
            slides[current].classList.remove("active");
            current = (index + slides.length) % slides.length;
            slides[current].classList.add("active");
        }

        function start() { timer = setInterval(function () { showSlide(current + 1); }, 5000); }
        function stop() { clearInterval(timer); }

        if (next) next.addEventListener("click", function () { showSlide(current + 1); });
        if (prev) prev.addEventListener("click", function () { showSlide(current - 1); });

        slider.addEventListener("mouseenter", stop);
        slider.addEventListener("mouseleave", start);
        start();
    });

    // FORMULARIO
    const form = document.getElementById("contactForm");

    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const nombre = document.getElementById("nombre").value;
            document.getElementById("respuesta").textContent =
                "¡Gracias, " + nombre + "! Tu opinión es importante para AquaWeb.";
            form.reset();
        });
    }

    // BURBUJAS DE FONDO
    const fondo = document.querySelector(".fondo-agua");
    const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (fondo && !sinMovimiento) {
        const cantidad = window.innerWidth < 800 ? 12 : 24;

        for (let i = 0; i < cantidad; i++) {
            const burbuja = document.createElement("span");
            const tamano = 10 + Math.random() * 40;

            burbuja.className = "burbuja " + (Math.random() < 0.5 ? "burbuja-azul" : "burbuja-verde");
            burbuja.style.width = tamano + "px";
            burbuja.style.height = tamano + "px";
            burbuja.style.left = Math.random() * 100 + "%";
            burbuja.style.animationDuration = 8 + Math.random() * 12 + "s";
            burbuja.style.animationDelay = -Math.random() * 20 + "s";

            fondo.appendChild(burbuja);
        }
    }

    // PANTALLA DE BIENVENIDA: clic para saltarla
    const intro = document.getElementById("intro");
    if (intro) {
        intro.addEventListener("click", function () { intro.remove(); });
        setTimeout(function () { intro.remove(); }, 5000);
    }

});