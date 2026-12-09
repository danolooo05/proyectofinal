// =====================================================================
// Pruebas unitarias de la lógica de negocio de BookShelf
// Cada prueba tiene encima dos comentarios: LÓGICA (qué se aplica) y
// ESPERADO (valor que debe devolver). Se usan para documentar el PDF.
// =====================================================================

const {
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
} = require("../src/logica");

const libros = require("../src/libros-datos");

// Datos válidos que se reutilizan en las pruebas del formulario
const datosValidos = {
    nombre: "Laura",
    apellidos: "Gómez Pérez",
    email: "laura@correo.com",
    telefono: "3101234567",
    descripcion: "Quiero proponer un libro nuevo para el catálogo.",
};

describe("Validación de campos del formulario", () => {
    // LÓGICA: Se prueba la expresión regular de letras con un nombre con tilde y espacio.
    // ESPERADO: true
    test("validarLetras acepta un nombre con letras, tildes y espacios", () => {
        expect(validarLetras("María José")).toBe(true);
    });

    // LÓGICA: Se envía un nombre que mezcla letras y números.
    // ESPERADO: false
    test("validarLetras rechaza un nombre que contiene números", () => {
        expect(validarLetras("Ana123")).toBe(false);
    });

    // LÓGICA: Se envía una cadena vacía; el campo es obligatorio (mínimo 1 carácter).
    // ESPERADO: false
    test("validarLetras rechaza una cadena vacía", () => {
        expect(validarLetras("")).toBe(false);
    });

    // LÓGICA: Valor límite superior: texto de exactamente 20 caracteres.
    // ESPERADO: true
    test("validarLetras acepta un texto de exactamente 20 caracteres", () => {
        expect(validarLetras("A".repeat(20))).toBe(true);
    });

    // LÓGICA: Valor límite superior + 1: texto de 21 caracteres (supera el máximo de 20).
    // ESPERADO: false
    test("validarLetras rechaza un texto de 21 caracteres", () => {
        expect(validarLetras("A".repeat(21))).toBe(false);
    });

    // LÓGICA: Se envía un teléfono formado solo por dígitos.
    // ESPERADO: true
    test("validarTelefono acepta un teléfono con solo dígitos", () => {
        expect(validarTelefono("3101234567")).toBe(true);
    });

    // LÓGICA: Se envía un teléfono que mezcla dígitos y letras.
    // ESPERADO: false
    test("validarTelefono rechaza un teléfono con letras", () => {
        expect(validarTelefono("31012abc")).toBe(false);
    });

    // LÓGICA: Se envía un correo con formato usuario@dominio.ext.
    // ESPERADO: true
    test("validarCorreo acepta un correo con formato válido", () => {
        expect(validarCorreo("ana@correo.com")).toBe(true);
    });

    // LÓGICA: Se envía un correo sin el símbolo arroba.
    // ESPERADO: false
    test("validarCorreo rechaza un correo sin arroba", () => {
        expect(validarCorreo("anacorreo.com")).toBe(false);
    });

    // LÓGICA: Se envía un correo sin punto en el dominio.
    // ESPERADO: false
    test("validarCorreo rechaza un correo sin punto en el dominio", () => {
        expect(validarCorreo("ana@correo")).toBe(false);
    });
});

describe("Validación completa del formulario de contacto", () => {
    // LÓGICA: Todos los campos son correctos; se arma el mensaje de agradecimiento con el nombre.
    // ESPERADO: { valido: true, mensaje: "¡Gracias por contactarnos, Laura! Hemos recibido tu mensaje." }
    test("validarFormulario acepta datos válidos y devuelve el agradecimiento", () => {
        expect(validarFormulario(datosValidos)).toEqual({
            valido: true,
            mensaje: crearMensajeGracias("Laura"),
        });
        expect(crearMensajeGracias("Laura")).toBe(
            "¡Gracias por contactarnos, Laura! Hemos recibido tu mensaje."
        );
    });

    // LÓGICA: El nombre llega con espacios al inicio y al final; se aplica trim antes de validar.
    // ESPERADO: valido = true y el mensaje usa el nombre sin espacios
    test("validarFormulario recorta los espacios del nombre", () => {
        const resultado = validarFormulario({ ...datosValidos, nombre: "  Laura  " });
        expect(resultado.valido).toBe(true);
        expect(resultado.mensaje).toBe(crearMensajeGracias("Laura"));
    });

    // LÓGICA: El nombre contiene números, así que falla la primera condición.
    // ESPERADO: valido = false con el mensaje de solo letras y máximo 20 caracteres
    test("validarFormulario rechaza un nombre inválido", () => {
        const resultado = validarFormulario({ ...datosValidos, nombre: "Laura99" });
        expect(resultado.valido).toBe(false);
        expect(resultado.mensaje).toBe(
            "El nombre y los apellidos deben contener solamente letras y máximo 20 caracteres."
        );
    });

    // LÓGICA: El nombre es válido pero los apellidos superan los 20 caracteres.
    // ESPERADO: valido = false con el mensaje de solo letras y máximo 20 caracteres
    test("validarFormulario rechaza apellidos demasiado largos", () => {
        const resultado = validarFormulario({ ...datosValidos, apellidos: "B".repeat(21) });
        expect(resultado.valido).toBe(false);
        expect(resultado.mensaje).toBe(
            "El nombre y los apellidos deben contener solamente letras y máximo 20 caracteres."
        );
    });

    // LÓGICA: Nombre y apellidos válidos, pero el teléfono tiene letras.
    // ESPERADO: valido = false con el mensaje "El teléfono debe contener solamente números."
    test("validarFormulario rechaza un teléfono con letras", () => {
        const resultado = validarFormulario({ ...datosValidos, telefono: "310abc" });
        expect(resultado.valido).toBe(false);
        expect(resultado.mensaje).toBe("El teléfono debe contener solamente números.");
    });

    // LÓGICA: Nombre, apellidos y teléfono válidos, pero el correo no tiene formato válido.
    // ESPERADO: valido = false con el mensaje de campos obligatorios y correo válido
    test("validarFormulario rechaza un correo inválido", () => {
        const resultado = validarFormulario({ ...datosValidos, email: "laura-correo" });
        expect(resultado.valido).toBe(false);
        expect(resultado.mensaje).toBe(
            "Todos los campos son obligatorios y el correo debe ser válido."
        );
    });

    // LÓGICA: Todos los campos son válidos, pero la descripción está vacía (campo obligatorio).
    // ESPERADO: valido = false con el mensaje de campos obligatorios y correo válido
    test("validarFormulario rechaza una descripción vacía", () => {
        const resultado = validarFormulario({ ...datosValidos, descripcion: "   " });
        expect(resultado.valido).toBe(false);
        expect(resultado.mensaje).toBe(
            "Todos los campos son obligatorios y el correo debe ser válido."
        );
    });
});

describe("Filtros del catálogo", () => {
    // LÓGICA: Sin género y sin texto de búsqueda no se descarta ningún libro.
    // ESPERADO: 20 libros
    test("filtrarLibros sin filtros devuelve los 20 libros", () => {
        expect(filtrarLibros(libros, "", "")).toHaveLength(20);
    });

    // LÓGICA: Filtro por el selector de género "Filosofía".
    // ESPERADO: 4 libros y todos con género "Filosofía"
    test("filtrarLibros por género devuelve solo ese género", () => {
        const resultado = filtrarLibros(libros, "Filosofía", "");
        expect(resultado).toHaveLength(4);
        expect(resultado.every((libro) => libro.genero === "Filosofía")).toBe(true);
    });

    // LÓGICA: Búsqueda por parte del título, escrita en mayúsculas (no distingue mayúsculas).
    // ESPERADO: un libro, "La tregua" (id 1)
    test("filtrarLibros busca por título sin distinguir mayúsculas", () => {
        const resultado = filtrarLibros(libros, "", "TREGUA");
        expect(resultado.map((libro) => libro.id)).toEqual([1]);
    });

    // LÓGICA: Búsqueda por el apellido del autor, que no aparece en ningún título.
    // ESPERADO: los libros con id 1 y 2 (Mario Benedetti)
    test("filtrarLibros busca por autor", () => {
        const resultado = filtrarLibros(libros, "", "benedetti");
        expect(resultado.map((libro) => libro.id)).toEqual([1, 2]);
    });

    // LÓGICA: Se combinan dos filtros: género "Novela" y autor "benedetti".
    // ESPERADO: 2 libros
    test("filtrarLibros combina género y búsqueda", () => {
        expect(filtrarLibros(libros, "Novela", "benedetti")).toHaveLength(2);
    });

    // LÓGICA: Se combinan dos filtros que no coinciden: género "Filosofía" y autor "benedetti".
    // ESPERADO: lista vacía []
    test("filtrarLibros devuelve vacío si género y búsqueda no coinciden", () => {
        expect(filtrarLibros(libros, "Filosofía", "benedetti")).toEqual([]);
    });

    // LÓGICA: El texto de búsqueda llega con espacios alrededor; se aplica trim.
    // ESPERADO: un libro, "Rayuela" (id 5)
    test("filtrarLibros ignora los espacios alrededor de la búsqueda", () => {
        const resultado = filtrarLibros(libros, "", "  rayuela  ");
        expect(resultado.map((libro) => libro.id)).toEqual([5]);
    });
});

describe("Paginación del catálogo", () => {
    // LÓGICA: La página 1 muestra los primeros 10 libros.
    // ESPERADO: ids del 1 al 10
    test("paginarLibros página 1 devuelve los primeros 10 libros", () => {
        const resultado = paginarLibros(libros, 1);
        expect(resultado.map((libro) => libro.id)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    // LÓGICA: La página 2 muestra los libros del 11 al 20.
    // ESPERADO: ids del 11 al 20
    test("paginarLibros página 2 devuelve los 10 libros restantes", () => {
        const resultado = paginarLibros(libros, 2);
        expect(resultado.map((libro) => libro.id)).toEqual([11, 12, 13, 14, 15, 16, 17, 18, 19, 20]);
    });

    // LÓGICA: Se pide una página que no existe (la 3 con 20 libros).
    // ESPERADO: lista vacía []
    test("paginarLibros devuelve vacío si la página no existe", () => {
        expect(paginarLibros(libros, 3)).toEqual([]);
    });

    // LÓGICA: 20 libros con 10 por página son exactamente 2 páginas.
    // ESPERADO: 2
    test("calcularTotalPaginas con 20 libros devuelve 2", () => {
        expect(calcularTotalPaginas(20)).toBe(2);
    });

    // LÓGICA: 21 libros necesitan una tercera página para el libro sobrante (redondeo hacia arriba).
    // ESPERADO: 3
    test("calcularTotalPaginas con 21 libros devuelve 3", () => {
        expect(calcularTotalPaginas(21)).toBe(3);
    });
});

describe("Detalle, contador y géneros", () => {
    // LÓGICA: Se busca el libro con id 1, que sí existe en el catálogo.
    // ESPERADO: el libro "La tregua"
    test("buscarLibroPorId devuelve el libro cuando existe", () => {
        expect(buscarLibroPorId(libros, 1).titulo).toBe("La tregua");
    });

    // LÓGICA: Se busca un id que no existe (999).
    // ESPERADO: null
    test("buscarLibroPorId devuelve null cuando no existe", () => {
        expect(buscarLibroPorId(libros, 999)).toBeNull();
    });

    // LÓGICA: El contador arma el texto con la cantidad de elementos de la lista.
    // ESPERADO: "Se encontraron 20 libros"
    test("contarResultados arma el mensaje con la cantidad de libros", () => {
        expect(contarResultados(libros)).toBe("Se encontraron 20 libros");
    });

    // LÓGICA: Se obtienen los géneros del catálogo sin repetir y en orden alfabético.
    // ESPERADO: ["Cuento", "Ficción", "Filosofía", "Literatura urbana", "Novela", "Realismo mágico"]
    test("obtenerGeneros devuelve los géneros sin repetir y ordenados", () => {
        expect(obtenerGeneros(libros)).toEqual([
            "Cuento",
            "Ficción",
            "Filosofía",
            "Literatura urbana",
            "Novela",
            "Realismo mágico",
        ]);
    });
});

describe("Carga asíncrona con promesas", () => {
    // LÓGICA: La promesa se resuelve después del retardo con la misma lista de libros.
    // ESPERADO: la promesa resuelve con el arreglo original de 20 libros
    test("cargarLibros resuelve con la lista de libros", async () => {
        const resultado = await cargarLibros(libros, 5);
        expect(resultado).toBe(libros);
        expect(resultado).toHaveLength(20);
    });
});