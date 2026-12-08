# BookShelf | Catálogo de libros

Sitio web de un catálogo digital de libros, hecho con HTML, CSS y JavaScript. Permite explorar una colección de obras literarias, filtrarlas, ver el detalle de cada una y enviar un mensaje de contacto.

- **Repositorio:** _https://github.com/danolooo05/proyectofinal_
- **Integrantes:** _Daniel Santiago Agudelo_

---

## 1. Descripción de las vistas

El proyecto tiene tres vistas, todas con la misma barra de navegación y el mismo pie de página.

| Vista | Archivo | Descripción |
|---|---|---|
| Inicio | `index.html` | Página de bienvenida. Presenta BookShelf, su historia, sus redes sociales, el formulario de contacto y los testimonios de los lectores. |
| Libros | `libros.html` | Catálogo de libros con filtros, tarjetas, paginación y un panel lateral con el detalle de cada libro. |
| Propuesta de valor | `propuesta.html` | Explica qué problema resuelve BookShelf y qué beneficios ofrece al lector. |

### Secciones de cada vista

**Inicio (`index.html`)**
1. Encabezado con logo y menú de navegación.
2. Hero con título, texto y botones "Explorar libros" y "Contactarme".
3. Presentación del proyecto con tarjeta de perfil.
4. Biografía en tres tarjetas (Pasión, Exploración, Descubrimiento).
5. Redes sociales (Instagram, Facebook, Goodreads).
6. Formulario de contacto.
7. Testimonios de lectores.
8. Pie de página.

**Libros (`libros.html`)**
1. Encabezado con logo y menú.
2. Título y descripción del catálogo.
3. Filtros: género, búsqueda por título o autor, y botones "Filtrar" y "Limpiar filtros".
4. Cuadrícula de tarjetas de libros con contador de resultados.
5. Paginación.
6. Panel lateral con el detalle del libro seleccionado.
7. Pie de página.

**Propuesta de valor (`propuesta.html`)**
1. Encabezado con logo y menú.
2. Título con la propuesta de valor.
3. El problema y la solución.
4. Tres beneficios de BookShelf.
5. Llamado a la acción (explorar libros o contactar).
6. Pie de página.

---

## 2. Requerimientos por vista

### Inicio
- **RF-01:** mostrar el menú de navegación con enlaces a Inicio, Libros, Propuesta de valor y Contacto.
- **RF-02:** mostrar la presentación principal con dos botones: uno lleva al catálogo y otro al formulario de contacto.
- **RF-03:** mostrar la información de BookShelf, la biografía, las redes sociales y los testimonios.
- **RF-04:** ofrecer un formulario de contacto con los campos nombre, apellidos, correo, teléfono y descripción.
- **RF-05:** validar el formulario:
  - nombre y apellidos: solo letras, máximo 20 caracteres;
  - teléfono: solo números;
  - correo: formato de correo válido;
  - todos los campos son obligatorios.
- **RF-06:** al enviar un formulario válido, mostrar un mensaje de agradecimiento con el nombre de la persona y limpiar los campos.

### Libros
- **RF-07:** cargar y mostrar el catálogo de 20 libros en tarjetas (título, autor, género, año y editorial).
- **RF-08:** mostrar cuántos libros se encontraron.
- **RF-09:** filtrar por género y buscar por título o autor.
- **RF-10:** limpiar los filtros y volver a mostrar todos los libros.
- **RF-11:** paginar el catálogo, con 10 libros por página.
- **RF-12:** al pulsar "Ver detalles", abrir un panel lateral con ID, título, autor, género, año, editorial, páginas y descripción.
- **RF-13:** poder cerrar el panel de detalles.
- **RF-14:** si ningún libro coincide con el filtro, mostrar el mensaje "No se encontraron libros".

### Propuesta de valor
- **RF-15:** mostrar el problema que resuelve el proyecto y la solución que propone.
- **RF-16:** mostrar los beneficios que ofrece al lector.
- **RF-17:** ofrecer enlaces para ir al catálogo o al formulario de contacto.

### Requerimientos generales (todas las vistas)
- **RNF-01:** diseño adaptable (responsive) a computador, tablet y celular.
- **RNF-02:** navegación consistente entre las tres vistas.
- **RNF-03:** funcionar en los navegadores modernos sin instalar nada adicional.

---

## 3. Características de las partes del sistema

### Estructura del proyecto

```
bookshelf/
├── index.html        → vista de Inicio
├── libros.html       → vista del catálogo
├── propuesta.html    → vista de Propuesta de valor
├── css/
│   └── styles.css    → estilos de todo el sitio
├── js/
│   ├── main.js       → validación del formulario de contacto
│   └── libros.js     → datos, filtros, paginación y detalle del catálogo
└── img/
    └── perfil.svg    → imagen del perfil (logo de BookShelf)
```

### Tecnologías
- **HTML5** semántico (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`).
- **CSS3** con Flexbox y Grid, y consultas de medios (`@media`) para los puntos de quiebre de 900 px y 600 px.
- **JavaScript** puro (sin librerías ni frameworks).

### Partes del sistema
- **Navegación (`header` y `nav`):** barra oscura con el logo y los enlaces, presente en las tres vistas.
- **Estilos (`css/styles.css`):** paleta de tonos café y beige, tipografía Arial y Georgia, botones y tarjetas reutilizables (`.btn`, `.btn-secondary`, `.bio-card`, `.book-card`).
- **Formulario de contacto (`js/main.js`):** captura el evento `submit`, evita la recarga de la página, valida los campos con expresiones regulares y muestra el mensaje de agradecimiento.
- **Catálogo (`js/libros.js`):**
  - los libros se guardan en un arreglo de objetos con `id`, `titulo`, `autor`, `genero`, `anio`, `editorial`, `paginas` y `descripcion`;
  - la carga se simula con una promesa y un retardo de 500 ms (`cargarLibros`);
  - `mostrarLibros` dibuja las tarjetas de la página actual;
  - `filtrarLibros` usa `filter` para combinar género y texto;
  - `mostrarPaginacion` crea los botones de página;
  - `mostrarDetalle` busca el libro con `find` y llena el panel lateral.

> Los datos del catálogo son de ejemplo y están dentro del código; el proyecto no usa base de datos ni servidor.

---

## 4. Procedimiento para poner en funcionamiento el proyecto

### Requisitos previos
- Un navegador web actualizado (Chrome, Edge, Firefox o similar).
- Opcional: [Visual Studio Code](https://code.visualstudio.com/) con la extensión **Live Server**.
- Opcional: [Git](https://git-scm.com/) para clonar el repositorio.

### Opción A: clonar con Git
1. Abre una terminal y ejecuta:
   ```bash
   git clone <enlace-del-repositorio>
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd <nombre-de-la-carpeta>
   ```
3. Abre el archivo `index.html` en el navegador (doble clic), o ábrelo con Live Server.

### Opción B: descargar el ZIP
1. En la página del repositorio en GitHub, pulsa **Code → Download ZIP**.
2. Descomprime la carpeta.
3. Abre `index.html` en el navegador.

### Opción C: ver el sitio publicado (GitHub Pages)
1. En el repositorio, ve a **Settings → Pages**.
2. En **Branch**, elige `main` y la carpeta `/ (root)`, y pulsa **Save**.
3. Espera uno o dos minutos y abre la dirección que GitHub muestra en esa misma página.

### Comprobar que todo funciona
1. En **Inicio** se ve el hero, las secciones y el formulario.
2. Envía el formulario con datos válidos: aparece el mensaje de agradecimiento.
3. En **Libros** se cargan las tarjetas, funcionan los filtros y la paginación, y "Ver detalles" abre el panel lateral.
4. En **Propuesta de valor** se ven las secciones y los enlaces funcionan.

## Cambios recientes
- Se agregaron los estilos del catálogo: tarjetas, paginación, filtros y panel lateral de detalle.
- Se añadió la imagen del perfil (img/perfil.svg) en el home.
- Se agregó el enlace "Contacto" al menú de la vista de libros.
- Las redes sociales ahora tienen enlaces.
- El catálogo ahora usa el resultado de la Promesa y muestra "Cargando libros...".
- Se eliminó el archivo vacío js/contacto.js.
