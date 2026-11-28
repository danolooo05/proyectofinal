
// Seleccionamos el formulario del HTML
const formulario = document.getElementById("contactForm");

// Seleccionamos el mensaje de agradecimiento
const mensajeGracias = document.getElementById("mensajeGracias");

// Escuchamos el evento de envío del formulario
formulario.addEventListener("submit", function(event) {

    // Evitamos que la página se recargue
    event.preventDefault();

    // Obtenemos los valores ingresados por el usuario
    const nombre = document.getElementById("nombre").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const descripcion = document.getElementById("descripcion").value.trim();

    // Expresiones para validar los campos
    const validarLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{1,20}$/;
    const validarNumeros = /^[0-9]+$/;

    // Validamos nombre y apellidos
    if (!validarLetras.test(nombre) || !validarLetras.test(apellidos)) {
        alert("El nombre y los apellidos deben contener solamente letras y máximo 20 caracteres.");
        return;
    }

    // Validamos el número telefónico
    if (!validarNumeros.test(telefono)) {
        alert("El teléfono debe contener solamente números.");
        return;
    }

    // Verificamos que el correo tenga un formato válido
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    // Mostramos el mensaje de agradecimiento
    mensajeGracias.textContent = "¡Gracias por contactarnos, " + nombre + "! Hemos recibido tu mensaje.";

    // Limpiamos los campos del formulario
    formulario.reset();

});
