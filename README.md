# MancosGames 🎮

**Juegos gratis para mancos y no tan mancos.**

MancosGames es una web que reúne en un solo sitio los mejores juegos *free-to-play* y los juegos de pago que las tiendas (Steam, Epic Games, GOG…) están regalando en este momento. Está pensada para jugadores de 12 a 35 años de España que quieren jugar sin gastar dinero.

Proyecto Endterm del módulo **M04/0373 Lenguajes de marcas y sistemas de gestión de información** (CFGS ASIR).

🔗 **Web publicada:** https://mancosgames.vercel.app/
🔗 **Repositorio:** https://github.com/Drrez23/m04-endterm

---

## Planificación

| Requisito | Respuesta |
|---|---|
| Temática | Catálogo de videojuegos gratis (free-to-play y juegos regalados) |
| Objetivo | Buscar juegos F2P por nombre o género, ver en tiempo real los juegos que regalan las tiendas y pedir aviso cuando un juego esté gratis |
| Target | Jugadores de 12 a 35 años |
| Alcance | Nacional (España) |
| Nombre del sitio | MancosGames |
| Logo del sitio | `assets/logo.png` (cabecera: `assets/logo_2.png`) |
| Paleta de colores | Primario Deep Purple #512DA8 / #673AB7 / #D1C4E9, acento Blue Grey #607D8B, texto #212121 / #757575 |
| API externa | GamerPower: https://www.gamerpower.com/api/giveaways |
| Tipografía principal | Orbitron. H1 32px (44px escritorio), H2 28px (30px escritorio), H3 18px |
| Tipografía secundaria | Roboto, párrafo 16px (1rem) |
| Repositorio GitHub | https://github.com/Drrez23/m04-endterm |
| Despliegue Vercel | https://mancosgames.vercel.app/ |

---

## Funcionalidades

- **Inicio:** logo, frase de bienvenida y un adelanto con los 2 primeros juegos que se regalan hoy.
- **Top 5 F2P:** tabla con los cinco juegos gratuitos recomendados, su género y sus plataformas.
- **Catálogo F2P:** 8 tarjetas de juegos con un **buscador que filtra en tiempo real** por nombre o por género, sin distinguir mayúsculas ni tildes. Si no hay resultados, sale un aviso.
- **Regalos:** juegos que están gratis ahora mismo, cargados en directo desde la **API de GamerPower**, con la fecha hasta la que están gratis.
- **Formulario "Avísame cuando esté gratis":** nombre, email, plataforma (`select`) y juego. Usa la validación nativa de HTML y muestra un mensaje de confirmación con JavaScript (no hay servidor, así que no se envía nada).
- **Menú ☰ plegable** en el móvil.
- **Menú con la sección activa:** el enlace de la sección que se está viendo queda resaltado al hacer scroll.
- **Modo oscuro 🌙**, que se recuerda al volver a entrar gracias a `localStorage`.
- **Página "Apóyanos"** (`apoyanos.html`), aún en construcción.

## Tecnologías

- **HTML5 semántico:** `header`, `nav`, `main`, `section`, `article`, `table` y `footer`, con formulario accesible (`label` + `for`) y atributos ARIA.
- **CSS3 mobile-first:**
  - variables en `:root`, que permiten el modo oscuro cambiando solo las variables;
  - Flexbox y Grid;
  - `@media (min-width: 48rem)` para escritorio;
  - unidades `rem`;
  - zonas táctiles de 48 px como mínimo.
- **JavaScript vanilla:** `addEventListener`, manipulación del DOM, `fetch` con `async/await` y `try/catch`, y `localStorage`.
- **Paleta:** Material Deep Purple (`#512DA8`, `#673AB7`, `#D1C4E9`) con acento Blue Grey (`#607D8B`).
- **Tipografías:** Orbitron (títulos) y Roboto (texto), de Google Fonts.
- **Despliegue:** GitHub + Vercel.

## Estructura de carpetas

```
m04-endterm/
├── index.html          Página principal
├── apoyanos.html       Página "Apóyanos" (en construcción)
├── README.md
├── css/
│   └── styles.css      Estilos (mobile-first)
├── js/
│   └── main.js         Menú, modo oscuro, buscador, API y formulario
└── assets/
    ├── logo.png            Logo grande (hero)
    ├── logo_2.png          Logo pequeño (cabecera y favicon)
    ├── boceto_mobile.png   Boceto de la versión móvil
    ├── boceto_desktop.png  Boceto de la versión escritorio
    └── juegos/             Portadas de los juegos del catálogo
```

## API utilizada

**GamerPower API**: https://www.gamerpower.com/api-read

Petición usada:

```
GET https://www.gamerpower.com/api/giveaways?type=game&sort-by=popularity
```

Devuelve un JSON con los juegos regalados. De cada uno se usan `title`, `thumbnail`, `platforms`, `end_date` y `open_giveaway_url`. Es gratuita y no necesita clave.

## Cómo verla en local

1. Clona el repositorio:
   ```
   git clone https://github.com/Drrez23/m04-endterm.git
   ```
2. Abre la carpeta en **VS Code**.
3. Con la extensión **Live Server**, haz clic derecho en `index.html` y elige **Open with Live Server**.


## Bocetos

| Móvil | Escritorio |
|---|---|
| ![Boceto móvil](assets/boceto_mobile.png) | ![Boceto escritorio](assets/boceto_desktop.png) |

## Capturas

### 1. Inicio
![Inicio](assets/capturas/01-inicio.png)

Cabecera con el logo y el menú, logo grande, frase de bienvenida y el adelanto "Gratis hoy" con los 2 primeros regalos de la API.

### 2. Buscador del catálogo
![Buscador](assets/capturas/02-buscador.png)

Al escribir en el buscador, las tarjetas se filtran en tiempo real por nombre o por género. Si no hay resultados, aparece un aviso.

### 3. Regalos (API GamerPower)
![Regalos](assets/capturas/03-regalos.png)

Juegos que se están regalando ahora mismo, cargados con `fetch`, con la fecha hasta la que están gratis y el botón para conseguirlos.

### 4. Formulario "Avísame cuando esté gratis"
![Formulario](assets/capturas/04-formulario.png)

Validación nativa (campos obligatorios, email y `select` de plataforma) y mensaje de confirmación al enviar.

### 5. Menú en el móvil
![Menú móvil](assets/capturas/05-menu-movil.png)

En pantallas pequeñas el menú se pliega en el botón ☰ y se despliega al pulsarlo.

### 6. Modo oscuro
![Modo oscuro](assets/capturas/06-modo-oscuro.png)

El botón 🌙 cambia a modo oscuro. La elección se guarda y se recuerda al volver a entrar.

### 7. Versión escritorio
![Escritorio](assets/capturas/07-escritorio.png)

En escritorio el menú se muestra en fila y las tarjetas del catálogo se reparten en varias columnas con Grid.

---

## Declaración de uso de Inteligencia Artificial

En este proyecto he usado herramientas de IA generativa como apoyo. Aquí explico cuáles, para qué y qué parte del trabajo es mía.

### Herramientas utilizadas

 Claude code -> Anthropic -> HTML primera versión, Completar el CSS, y completo JS, explicaciones y revisiones del código 
 Nano Banana (Gemini) -> Google -> Generación de logos de MancosGames 

### Para qué se ha usado la IA

- **HTML:** Claude generó la estructura base de `index.html` y `apoyanos.html` a partir de mi planificación y mis bocetos. Yo la revisé y la ajusté (textos, secciones, rutas de los logos).
- **CSS:** escribí el root y el prompt con lo que quería (mobile-first, Grid, Flex, variables, paleta Deep Purple, zonas táctiles de 48 px) Claude  `styles.css`. Después lo revisé y lo corregí con algunas observaciones de Claude.
- **JavaScript:** Claude generó `main.js` completo y comentado: menú, menú activo (marca la sección que se está viendo), modo oscuro, buscador, `fetch` a la API y formulario. Yo lo revisé y comprobé que todo funcionaba.
- **Logo:** se generó con Nano Banana (Gemini). Yo lo exporté en PNG y preparé una versión grande (512×512) y otra pequeña para la cabecera.
- **Revisiones:** usé Claude para revisar el HTML y el CSS (semántica, rutas, accesibilidad, requisitos del enunciado) y para que me explicara los conceptos que no tenía claros (sobretodo en JS).

### Qué he hecho yo

- La idea, el tema, el nombre MancosGames, la paleta de colores y la elección de la API de GamerPower.
- La tabla de requisitos y los bocetos de móvil y escritorio, dibujados a mano en Excalidraw.
- Los prompts y las decisiones de diseño y contenido.
- La revisión, la corrección y la integración de todo el código.
- La organización del repositorio, los commits y el despliegue en Vercel.

### Revisión humana

Todo lo generado por IA lo he leído, revisado y probado antes de subirlo. He comprobado en el navegador, en móvil y en escritorio, que funcionan:

- el menú;
- el modo oscuro;
- el buscador;
- la carga de la API;
- el formulario.

