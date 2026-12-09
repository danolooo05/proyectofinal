// =====================================================================
// Lógica de negocio de BookShelf (catálogo de libros)
// Estas funciones salen de js/main.js (formulario) y js/libros.js (catálogo),
// pero no usan el DOM, así que se pueden probar con pruebas unitarias.
// =====================================================================

const LIBROS_POR_PAGINA = 10;

// Solo letras (con tildes, ñ y espacios), entre 1 y 20 caracteres
const REGEX_LETRAS = /^[A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]{1,20}$/;
// Solo dígitos, al menos uno
const REGEX_NUMEROS = /^[0-9]+$/;
// Formato básico de correo: algo@dominio.ext
const REGEX_CORREO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MENSAJE_LETRAS =
    "El nombre y los apellidos deben contener solamente letras y máximo 20 caracteres.";
const MENSAJE_TELEFONO = "El teléfono debe contener solamente números.";
const MENSAJE_OBLIGATORIOS =
    "Todos los campos son obligatorios y el correo debe ser válido.";

// ---------------------------------------------------------------------
// Formulario de contacto
// ---------------------------------------------------------------------

function validarLetras(texto) {
    return REGEX_LETRAS.test(texto);
}

function validarTelefono(texto) {
    return REGEX_NUMEROS.test(texto);
}

function validarCorreo(texto) {
    return REGEX_CORREO.test(texto);
}

function crearMensajeGracias(nombre) {
    return "¡Gracias por contactarnos, " + nombre + "! Hemos recibido tu mensaje.";
}

// Valida todo el formulario y devuelve { valido, mensaje }
function validarFormulario(datos) {
    const nombre = datos.nombre.trim();
    const apellidos = datos.apellidos.trim();
    const email = datos.email.trim();
    const telefono = datos.telefono.trim();
    const descripcion = datos.descripcion.trim();

    if (!validarLetras(nombre) || !validarLetras(apellidos)) {
        return { valido: false, mensaje: MENSAJE_LETRAS };
    }

    if (!validarTelefono(telefono)) {
        return { valido: false, mensaje: MENSAJE_TELEFONO };
    }

    if (!validarCorreo(email) || descripcion === "") {
        return { valido: false, mensaje: MENSAJE_OBLIGATORIOS };
    }

    return { valido: true, mensaje: crearMensajeGracias(nombre) };
}

// ---------------------------------------------------------------------
// Catálogo de libros
// ---------------------------------------------------------------------

// Filtra por género (selector) y por texto en título o autor
function filtrarLibros(libros, genero, busqueda) {
    const texto = busqueda.toLowerCase().trim();

    return libros.filter((libro) => {
        const coincideGenero = genero === "" || libro.genero === genero;

        const coincideBusqueda =
            libro.titulo.toLowerCase().includes(texto) ||
            libro.autor.toLowerCase().includes(texto);

        return coincideGenero && coincideBusqueda;
    });
}

// Devuelve los libros de una página (10 por página)
function paginarLibros(libros, pagina) {
    const inicio = (pagina - 1) * LIBROS_POR_PAGINA;
    return libros.slice(inicio, inicio + LIBROS_POR_PAGINA);
}

function calcularTotalPaginas(totalLibros) {
    return Math.ceil(totalLibros / LIBROS_POR_PAGINA);
}

// Busca un libro por su id; si no existe devuelve null
function buscarLibroPorId(libros, id) {
    return libros.find((libro) => libro.id === id) || null;
}

function contarResultados(libros) {
    return "Se encontraron " + libros.length + " libros";
}

// Lista de géneros sin repetir y ordenados (para llenar el selector)
function obtenerGeneros(libros) {
    const generos = libros.map((libro) => libro.genero);
    return [...new Set(generos)].sort();
}

// Simula una petición asíncrona con una promesa
function cargarLibros(libros, retardo) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(libros);
        }, retardo);
    });
}

module.exports = {
    LIBROS_POR_PAGINA,
    validarLetras,
    validarTelefono,
    validarCorreo,
    crearMensajeGracias,
    validarFormulario,
    filtrarLibros,
    paginarLibros,
    calcularTotalPaginas,
    buscarLibroPorId,
    contarResultados,
    obtenerGeneros,
    cargarLibros,
};