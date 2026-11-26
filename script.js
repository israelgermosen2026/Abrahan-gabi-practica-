

document.addEventListener("DOMContentLoaded", function () {



    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }




    const botonModo = document.getElementById("modo");

   
    const temaGuardado = localStorage.getItem("tema-abrahan");

    if (temaGuardado === "claro") {
        document.body.classList.add("modo-claro");
    }

    function actualizarIcono() {

        const icono = botonModo.querySelector("i");

        if (document.body.classList.contains("modo-claro")) {
            icono.className = "fas fa-moon";
        } else {
            icono.className = "fas fa-sun";
        }

    }

    actualizarIcono();

    botonModo.addEventListener("click", function () {

        document.body.classList.toggle("modo-claro");

        if (document.body.classList.contains("modo-claro")) {

            localStorage.setItem("tema-abrahan", "claro");

        } else {

            localStorage.setItem("tema-abrahan", "oscuro");

        }

        actualizarIcono();

    });




    const botonArriba = document.getElementById("arriba");

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {

            botonArriba.classList.add("visible");

        } else {

            botonArriba.classList.remove("visible");

        }

    });

    botonArriba.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });




    const elementos = document.querySelectorAll(
        ".tarjeta, .proyecto, .habilidad, .sobre-card, .informacion, .formacion-card, .contacto-card"
    );

    const observador = new IntersectionObserver(function (entradas) {

        entradas.forEach(function (entrada) {

            if (entrada.isIntersecting) {

                entrada.target.classList.add("mostrar");

                observador.unobserve(entrada.target);

            }

        });

    }, {
        threshold: 0.12
    });

    elementos.forEach(function (elemento) {

        elemento.classList.add("animar");

        observador.observe(elemento);

    });




    const enlaces = document.querySelectorAll(".nav-link");
    const menu = document.getElementById("menu");

    enlaces.forEach(function (enlace) {

        enlace.addEventListener("click", function () {

            if (window.innerWidth < 992 && menu.classList.contains("show")) {

                bootstrap.Collapse.getOrCreateInstance(menu).hide();

            }

        });

    });

});
