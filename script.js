/* Efecto de rebote del corazón azul al presionarlo. */
(function () {
    var boton = document.querySelector('.boton-corazon');
    if (!boton) return;

    var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');

    boton.addEventListener('click', function () {
        if (sinMovimiento.matches) return;

        boton.classList.remove('presionado');
        void boton.offsetWidth;
        boton.classList.add('presionado');

        window.setTimeout(function () {
            boton.classList.remove('presionado');
        }, 600);
    });
})();
