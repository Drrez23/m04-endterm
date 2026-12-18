/* =========================================================
   MancosGames - JavaScript
   1. Menú ☰ (colapsar en el móvil)
   1b. Menú activo (marca la sección que se está viendo)
   2. Modo oscuro 🌙 (se guarda en localStorage)
   3. Buscador del catálogo (filtro en tiempo real)
   4. Regalos de la API GamerPower (fetch + async/await)
   5. Formulario "Avísame" (mensaje de confirmación)
   ========================================================= */


/* ========== 1. MENÚ ☰ (MÓVIL) ==========
   El CSS muestra el menú cuando el botón tiene aria-expanded="true". */
const btnMenu = document.getElementById("btn-menu");

if (btnMenu) {
    btnMenu.addEventListener("click", () => {
        const abierto = btnMenu.getAttribute("aria-expanded") === "true";

        btnMenu.setAttribute("aria-expanded", !abierto);
        btnMenu.setAttribute("aria-label", abierto ? "Abrir menú" : "Cerrar menú");
    });

    // Al pulsar un enlace del menú, el menú se cierra
    document.querySelectorAll(".menu__enlace").forEach((enlace) => {
        enlace.addEventListener("click", () => {
            btnMenu.setAttribute("aria-expanded", "false");
            btnMenu.setAttribute("aria-label", "Abrir menú");
        });
    });
}


/* ========== 1b. MENÚ ACTIVO ==========
   Marca en el menú el enlace de la sección que se está viendo.
   IntersectionObserver avisa cuando una sección entra en la
   franja central de la pantalla, sin tener que escuchar el scroll. */
const enlacesMenu = document.querySelectorAll('.menu__enlace[href^="#"]');

// Quita la marca a todos los enlaces y se la pone al de la sección "id"
function marcarEnlaceActivo(id) {
    enlacesMenu.forEach((enlace) => {
        const activo = enlace.getAttribute("href") === "#" + id;
        enlace.classList.toggle("menu__enlace--activo", activo);

        // aria-current: los lectores de pantalla dicen "sección actual"
        if (activo) {
            enlace.setAttribute("aria-current", "true");
        } else {
            enlace.removeAttribute("aria-current");
        }
    });
}

if (enlacesMenu.length > 0 && "IntersectionObserver" in window) {
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                marcarEnlaceActivo(entrada.target.id);
            }
        });
    }, {
        // Solo cuenta la franja del centro de la pantalla
        rootMargin: "-40% 0px -55% 0px"
    });

    // Observamos todas las secciones con id (también el inicio,
    // que no tiene enlace: así no se marca nada al estar arriba)
    document.querySelectorAll("main section[id]").forEach((seccion) => {
        observador.observe(seccion);
    });
}


/* ========== 2. MODO OSCURO 🌙 ==========
   El CSS cambia los colores si el <body> tiene la clase "oscuro". */
const btnTema = document.getElementById("btn-tema");

// Pone o quita el modo oscuro y actualiza el botón
function aplicarTema(oscuro) {
    document.body.classList.toggle("oscuro", oscuro);

    if (btnTema) {
        btnTema.textContent = oscuro ? "☀️" : "🌙";
        btnTema.setAttribute("aria-label", oscuro ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    }
}

// Al cargar la página, usamos el tema guardado (si hay)
// Si no hay nada guardado (primera visita), el modo oscuro es el predeterminado.
// Solo se usa el claro si el usuario lo eligió antes.
aplicarTema(localStorage.getItem("tema") !== "claro");

if (btnTema) {
    btnTema.addEventListener("click", () => {
        const oscuro = !document.body.classList.contains("oscuro");
        aplicarTema(oscuro);
        localStorage.setItem("tema", oscuro ? "oscuro" : "claro");
    });
}


/* ========== 3. BUSCADOR DEL CATÁLOGO ==========
   Cada vez que se escribe (evento "input"), se ocultan las tarjetas
   cuyo nombre o género no contienen el texto buscado. */
const buscador = document.getElementById("buscador");
const tarjetasCatalogo = document.querySelectorAll("#lista-juegos .tarjeta");
const sinResultados = document.getElementById("sin-resultados");

// Pasa a minúsculas y quita las tildes: "Acción" -> "accion"
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

if (buscador) {
    buscador.addEventListener("input", () => {
        const busqueda = normalizar(buscador.value.trim());
        let visibles = 0;

        tarjetasCatalogo.forEach((tarjeta) => {
            const nombre = tarjeta.querySelector(".tarjeta__nombre").textContent;
            const genero = tarjeta.dataset.genero;          // lee data-genero
            const coincide = normalizar(nombre + " " + genero).includes(busqueda);

            tarjeta.hidden = !coincide;                      // hidden = oculto
            if (coincide) visibles++;
        });

        // Si no se ve ninguna tarjeta, mostramos el aviso
        sinResultados.hidden = visibles > 0;
    });
}


/* ========== 4. REGALOS (API GamerPower) ==========
   fetch pide los datos a la API. Con async/await esperamos la
   respuesta y con try/catch mostramos un error si algo falla. */
const URL_API = "https://www.gamerpower.com/api/giveaways?type=game&sort-by=popularity";
const listaRegalos = document.getElementById("lista-regalos");
const previewRegalos = document.getElementById("preview-regalos");

// Crea la tarjeta de un regalo con las mismas clases que el catálogo.
// Usamos textContent (no innerHTML) para que el texto de la API
// no se pueda interpretar como HTML.
function crearTarjetaRegalo(regalo) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta";

    const img = document.createElement("img");
    img.src = regalo.thumbnail;
    img.alt = "Portada de " + regalo.title;
    img.className = "tarjeta__img";
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "tarjeta__info";

    const nombre = document.createElement("h3");
    nombre.className = "tarjeta__nombre";
    nombre.textContent = regalo.title;

    const plataforma = document.createElement("span");
    plataforma.className = "etiqueta";
    plataforma.textContent = regalo.platforms;

    // "Gratis hasta": la API da "N/A" si no hay fecha de fin
    const fin = document.createElement("p");
    fin.textContent = regalo.end_date === "N/A"
        ? "Gratis por tiempo limitado"
        : "Gratis hasta el " + new Date(regalo.end_date.replace(" ", "T")).toLocaleDateString("es-ES");

    const enlace = document.createElement("a");
    enlace.className = "boton";
    enlace.href = regalo.open_giveaway_url;
    enlace.target = "_blank";
    enlace.rel = "noopener";
    enlace.textContent = "Conseguir gratis";

    info.append(nombre, plataforma, fin, enlace);
    tarjeta.append(img, info);
    return tarjeta;
}

// Muestra un mensaje (cargando o error) dentro de un contenedor
function mostrarEstado(contenedor, texto) {
    const p = document.createElement("p");
    p.className = "estado";
    p.textContent = texto;
    contenedor.replaceChildren(p);
}

async function cargarRegalos() {
    // Estado de carga
    mostrarEstado(listaRegalos, "Cargando regalos…");
    if (previewRegalos) mostrarEstado(previewRegalos, "Cargando regalos…");

    try {
        const respuesta = await fetch(URL_API);

        // fetch no da error con un 404 o 500: lo comprobamos nosotros
        if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
        }

        const regalos = await respuesta.json();

        if (!Array.isArray(regalos) || regalos.length === 0) {
            mostrarEstado(listaRegalos, "Ahora mismo no hay juegos regalados. ¡Vuelve pronto!");
            if (previewRegalos) mostrarEstado(previewRegalos, "Hoy no hay regalos.");
            return;
        }

        // Sección Regalos: los 8 primeros
        listaRegalos.replaceChildren(...regalos.slice(0, 8).map(crearTarjetaRegalo));

        // Preview del inicio: los 2 primeros
        if (previewRegalos) {
            previewRegalos.replaceChildren(...regalos.slice(0, 2).map(crearTarjetaRegalo));
        }
    } catch (error) {
        // Estado de error (sin conexión, API caída...)
        console.error("No se pudieron cargar los regalos:", error);
        mostrarEstado(listaRegalos, "No hemos podido cargar los regalos. Inténtalo más tarde.");
        if (previewRegalos) mostrarEstado(previewRegalos, "No hemos podido cargar los regalos.");
    }
}

if (listaRegalos) {
    cargarRegalos();
}


/* ========== 5. FORMULARIO "AVÍSAME" ==========
   No hay servidor: al enviar, mostramos un mensaje de confirmación. */
const formAvisame = document.getElementById("form-avisame");
const mensajeForm = document.getElementById("mensaje-form");

if (formAvisame) {
    formAvisame.addEventListener("submit", (evento) => {
        evento.preventDefault();                // evita que la página se recargue

        const nombre = document.getElementById("nombre").value.trim();
        const juego = document.getElementById("juego").value.trim();
        const plataforma = document.getElementById("plataforma").value;

        // Evita enviar campos con solo espacios
        if (nombre === "" || juego === "") {
            mensajeForm.textContent = "Escribe tu nombre y el juego (no valen solo espacios).";
            return;
        }

        mensajeForm.textContent =
            "¡Gracias, " + nombre + "! Te avisaremos cuando " + juego +
            " esté gratis en " + plataforma + ".";

        formAvisame.reset();                    // vacía los campos
    });
}
