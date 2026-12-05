
// Base de datos de libros (datos de ejemplo)
const libros = [
    {
        id: 1,
        titulo: "La tregua",
        autor: "Mario Benedetti",
        genero: "Novela",
        anio: 1960,
        editorial: "Editorial Sudamericana",
        paginas: 192,
        descripcion: "Una novela que presenta la vida cotidiana y emocional de Martín Santomé."
    },
    {
        id: 2,
        titulo: "Gracias por el fuego",
        autor: "Mario Benedetti",
        genero: "Novela",
        anio: 1965,
        editorial: "Seix Barral",
        paginas: 240,
        descripcion: "Una historia sobre los conflictos familiares, sociales y políticos."
    },
    {
        id: 3,
        titulo: "¡Que viva la música!",
        autor: "Andrés Caicedo",
        genero: "Literatura urbana",
        anio: 1977,
        editorial: "Instituto Colombiano de Cultura",
        paginas: 205,
        descripcion: "Una novela ambientada en Cali que explora la juventud y la cultura musical."
    },
    {
        id: 4,
        titulo: "El atravesado",
        autor: "Andrés Caicedo",
        genero: "Literatura urbana",
        anio: 1975,
        editorial: "Ediciones Pirata de Calidad",
        paginas: 120,
        descripcion: "Relato sobre la juventud, la violencia urbana y la vida en Cali."
    },
    {
        id: 5,
        titulo: "Rayuela",
        autor: "Julio Cortázar",
        genero: "Ficción",
        anio: 1963,
        editorial: "Editorial Sudamericana",
        paginas: 600,
        descripcion: "Una novela experimental que invita al lector a explorar diferentes formas de lectura."
    },
    {
        id: 6,
        titulo: "Bestiario",
        autor: "Julio Cortázar",
        genero: "Cuento",
        anio: 1951,
        editorial: "Editorial Sudamericana",
        paginas: 160,
        descripcion: "Colección de cuentos donde situaciones cotidianas se mezclan con elementos fantásticos."
    },
    {
        id: 7,
        titulo: "La ciudad y los perros",
        autor: "Mario Vargas Llosa",
        genero: "Novela",
        anio: 1963,
        editorial: "Seix Barral",
        paginas: 448,
        descripcion: "Una novela sobre la disciplina, la violencia y las relaciones dentro de un colegio militar."
    },
    {
        id: 8,
        titulo: "Conversación en La Catedral",
        autor: "Mario Vargas Llosa",
        genero: "Novela",
        anio: 1969,
        editorial: "Seix Barral",
        paginas: 720,
        descripcion: "Una obra que examina la sociedad y la política peruana."
    },
    {
        id: 9,
        titulo: "Cien años de soledad",
        autor: "Gabriel García Márquez",
        genero: "Realismo mágico",
        anio: 1967,
        editorial: "Editorial Sudamericana",
        paginas: 496,
        descripcion: "La historia de varias generaciones de la familia Buendía en Macondo."
    },
    {
        id: 10,
        titulo: "El amor en los tiempos del cólera",
        autor: "Gabriel García Márquez",
        genero: "Realismo mágico",
        anio: 1985,
        editorial: "Editorial Oveja Negra",
        paginas: 496,
        descripcion: "Una historia sobre el amor, el paso del tiempo y las relaciones humanas."
    },
    {
        id: 11,
        titulo: "La ignorancia",
        autor: "Milan Kundera",
        genero: "Ficción",
        anio: 2000,
        editorial: "Tusquets Editores",
        paginas: 200,
        descripcion: "Una novela que reflexiona sobre el exilio, la memoria y la nostalgia."
    },
    {
        id: 12,
        titulo: "La insoportable levedad del ser",
        autor: "Milan Kundera",
        genero: "Filosofía",
        anio: 1984,
        editorial: "Tusquets Editores",
        paginas: 320,
        descripcion: "Una reflexión sobre el amor, la libertad, las decisiones y el sentido de la existencia."
    },
    {
        id: 13,
        titulo: "La metamorfosis",
        autor: "Franz Kafka",
        genero: "Ficción",
        anio: 1915,
        editorial: "Alianza Editorial",
        paginas: 128,
        descripcion: "Una narración sobre la transformación y el aislamiento de Gregor Samsa."
    },
    {
        id: 14,
        titulo: "El proceso",
        autor: "Franz Kafka",
        genero: "Ficción",
        anio: 1925,
        editorial: "Alianza Editorial",
        paginas: 256,
        descripcion: "Una novela sobre un hombre que enfrenta un proceso judicial inexplicable."
    },
    {
        id: 15,
        titulo: "Siddhartha",
        autor: "Hermann Hesse",
        genero: "Filosofía",
        anio: 1922,
        editorial: "Alianza Editorial",
        paginas: 160,
        descripcion: "Un recorrido personal en busca del conocimiento y la comprensión de la vida."
    },
    {
        id: 16,
        titulo: "Demian",
        autor: "Hermann Hesse",
        genero: "Filosofía",
        anio: 1919,
        editorial: "Alianza Editorial",
        paginas: 192,
        descripcion: "Una novela sobre el crecimiento personal, la identidad y el autoconocimiento."
    },
    {
        id: 17,
        titulo: "El extranjero",
        autor: "Albert Camus",
        genero: "Filosofía",
        anio: 1942,
        editorial: "Alianza Editorial",
        paginas: 128,
        descripcion: "Una obra que explora el absurdo y la relación del individuo con la sociedad."
    },
    {
        id: 18,
        titulo: "La peste",
        autor: "Albert Camus",
        genero: "Novela",
        anio: 1947,
        editorial: "Gallimard",
        paginas: 320,
        descripcion: "Una historia sobre una ciudad que enfrenta una epidemia y sus consecuencias."
    },
    {
        id: 19,
        titulo: "Crimen y castigo",
        autor: "Fiódor Dostoyevski",
        genero: "Novela",
        anio: 1866,
        editorial: "Alianza Editorial",
        paginas: 800,
        descripcion: "Una novela psicológica sobre la culpa, la moral y las decisiones humanas."
    },
    {
        id: 20,
        titulo: "El jugador",
        autor: "Fiódor Dostoyevski",
        genero: "Novela",
        anio: 1867,
        editorial: "Alianza Editorial",
        paginas: 224,
        descripcion: "Una novela que aborda las obsesiones y los conflictos personales."
    }
];

// Variables para controlar el catálogo
const librosPorPagina = 10;
let paginaActual = 1;
let librosFiltrados = [...libros];

// Elementos del HTML
const listaLibros = document.getElementById("listaLibros");
const paginacion = document.getElementById("paginacion");
const contadorLibros = document.getElementById("contadorLibros");
const filtroGenero = document.getElementById("filtroGenero");
const filtroTitulo = document.getElementById("filtroTitulo");
const btnFiltrar = document.getElementById("btnFiltrar");
const btnLimpiar = document.getElementById("btnLimpiar");
const detalleLibro = document.getElementById("detalleLibro");
const contenidoDetalle = document.getElementById("contenidoDetalle");
const cerrarDetalle = document.getElementById("cerrarDetalle");

// Cargamos los libros simulando una petición asíncrona
function cargarLibros() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(libros);
        }, 500);
    });
}

// Mostramos las tarjetas de libros
function mostrarLibros() {

    const inicio = (paginaActual - 1) * librosPorPagina;
    const final = inicio + librosPorPagina;

    const librosPagina = librosFiltrados.slice(inicio, final);

    listaLibros.innerHTML = "";

    contadorLibros.textContent =
        `Se encontraron ${librosFiltrados.length} libros`;

    if (librosPagina.length === 0) {
        listaLibros.innerHTML = "<p>No se encontraron libros.</p>";
        paginacion.innerHTML = "";
        return;
    }

    librosPagina.forEach((libro) => {

        listaLibros.innerHTML += `
            <article class="book-card">
                <div class="book-cover">📖</div>

                <h3>${libro.titulo}</h3>

                <p><strong>Autor:</strong> ${libro.autor}</p>
                <p><strong>Género:</strong> ${libro.genero}</p>
                <p><strong>Año:</strong> ${libro.anio}</p>
                <p><strong>Editorial:</strong> ${libro.editorial}</p>

                <button class="btn" data-id="${libro.id}">
                    Ver detalles
                </button>
            </article>
        `;
    });

    mostrarPaginacion();
}

// Creamos los botones de paginación
function mostrarPaginacion() {

    const totalPaginas = Math.ceil(
        librosFiltrados.length / librosPorPagina
    );

    paginacion.innerHTML = "";

    for (let i = 1; i <= totalPaginas; i++) {

        paginacion.innerHTML += `
            <button
                class="page-button ${i === paginaActual ? "active" : ""}"
                data-pagina="${i}">
                ${i}
            </button>
        `;
    }
}

// Aplicamos los filtros seleccionados
function filtrarLibros() {

    const genero = filtroGenero.value;
    const busqueda = filtroTitulo.value.toLowerCase().trim();

    librosFiltrados = libros.filter((libro) => {

        const coincideGenero =
            genero === "" || libro.genero === genero;

        const coincideBusqueda =
            libro.titulo.toLowerCase().includes(busqueda) ||
            libro.autor.toLowerCase().includes(busqueda);

        return coincideGenero && coincideBusqueda;
    });

    paginaActual = 1;
    mostrarLibros();
}

// Mostramos toda la información de un libro
function mostrarDetalle(id) {

    const libro = libros.find((elemento) => elemento.id === id);

    if (!libro) return;

    contenidoDetalle.innerHTML = `
        <div class="detail-cover">📚</div>

        <h2>${libro.titulo}</h2>

        <p><strong>ID:</strong> ${libro.id}</p>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>Género:</strong> ${libro.genero}</p>
        <p><strong>Año:</strong> ${libro.anio}</p>
        <p><strong>Editorial:</strong> ${libro.editorial}</p>
        <p><strong>Páginas:</strong> ${libro.paginas}</p>

        <h3>Descripción</h3>
        <p>${libro.descripcion}</p>
    `;

    detalleLibro.classList.add("active");
}

// Detectamos cuando se selecciona un libro
listaLibros.addEventListener("click", function(event) {

    const boton = event.target.closest("button[data-id]");

    if (boton) {
        const id = Number(boton.dataset.id);
        mostrarDetalle(id);
    }
});

// Detectamos cuando se selecciona otra página
paginacion.addEventListener("click", function(event) {

    const boton = event.target.closest("button[data-pagina]");

    if (boton) {
        paginaActual = Number(boton.dataset.pagina);
        mostrarLibros();
    }
});

// Eventos de los filtros
btnFiltrar.addEventListener("click", filtrarLibros);

// Limpiamos los filtros
btnLimpiar.addEventListener("click", function() {

    filtroGenero.value = "";
    filtroTitulo.value = "";

    librosFiltrados = [...libros];
    paginaActual = 1;

    mostrarLibros();
});

// Cerramos el panel de detalles
cerrarDetalle.addEventListener("click", function() {
    detalleLibro.classList.remove("active");
});

// Iniciamos el catálogo
async function iniciarCatalogo() {

    listaLibros.innerHTML = "<p>Cargando libros...</p>";

    // Esperamos la respuesta de la promesa y usamos sus datos
    const datos = await cargarLibros();

    librosFiltrados = [...datos];

    mostrarLibros();
}

iniciarCatalogo();
