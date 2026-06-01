# 📄 Documentación Técnica — SPA Rick and Morty

> **Proyecto:** `spa-rick-morty` v1.0.0  

---
## Diagrama de Flujo
<img width="2183" height="1922" alt="image" src="https://github.com/user-attachments/assets/793ade8b-43b7-476a-aede-6cd905af7733" />

---

## Tabla de Contenidos

1. [Resumen del Proyecto](#1-resumen-del-proyecto)
2. [Arquitectura General](#2-arquitectura-general)
3. [Estructura de Carpetas](#3-estructura-de-carpetas)
4. [Configuración y Variables de Entorno](#4-configuración-y-variables-de-entorno)
   - [¿Qué es un archivo .env?](#qué-es-un-archivo-env)
   - [Paso a paso: crear el .env](#paso-a-paso-crear-el-archivo-env)
   - [Cómo se consumen en el código](#cómo-se-consumen-en-el-código)
   - [Múltiples entornos](#múltiples-entornos)
5. [Punto de Entrada — `index.html`](#5-punto-de-entrada--indexhtml)
6. [Módulo Principal — `app.js`](#6-módulo-principal--appjs)
7. [Sistema de Routing — `router.js`](#7-sistema-de-routing--routerjs)
8. [Capa de Servicios](#8-capa-de-servicios)
   - [httpClient.js](#81-httpclientjs)
   - [api.js](#82-apijs)
9. [Utilidades — `helpers.js`](#9-utilidades--helpersjs)
10. [Componentes Reutilizables](#10-componentes-reutilizables)
    - [navbar.js](#101-navbarjs)
    - [characterCard.js](#102-charactercardjs)
11. [Páginas (Pages)](#11-páginas-pages)
    - [home.js](#111-homejs)
    - [about.js](#112-aboutjs)
    - [contacts.js](#113-contactsjs)
    - [createCharacter.js](#114-createcharacterjs)
    - [editCharacter.js](#115-editcharacterjs)
12. [Vistas HTML (Templates)](#12-vistas-html-templates)
13. [Estilos — `styles.css`](#13-estilos--stylescss)
14. [Persistencia con localStorage](#14-persistencia-con-localstorage)
15. [Flujo de Datos Completo](#15-flujo-de-datos-completo)
16. [Dependencias](#16-dependencias)
17. [Scripts disponibles](#17-scripts-disponibles)
18. [Guía de Inicio Rápido](#18-guía-de-inicio-rápido)
19. [Limitaciones y Posibles Mejoras](#19-limitaciones-y-posibles-mejoras)

---

## 1. Resumen del Proyecto

Esta aplicación es una **SPA (Single Page Application)** construida con **JavaScript Vanilla puro**, sin ningún framework como React, Vue o Angular. Su propósito es demostrar cómo implementar una arquitectura modular y un sistema de routing del lado del cliente sin depender de librerías de UI.

Conecta con la [Rick and Morty API](https://rickandmortyapi.com/) para listar personajes, y adicionalmente permite al usuario:

- Ver el listado de personajes de la API.
- **Crear** personajes propios (almacenados en `localStorage`).
- **Editar** tanto personajes locales como los de la API (las ediciones se guardan localmente sin modificar la API).
- Navegar entre páginas sin recarga del navegador gracias al **History API**.

---

## 2. Arquitectura General

El proyecto sigue una arquitectura de capas inspirada en el patrón **MVC ligero**:

```
┌────────────────────────────────────────────────────┐
│                    index.html                      │
│          (Shell único de la aplicación)            │
└──────────────────────┬─────────────────────────────┘
                       │ <script type="module">
┌──────────────────────▼─────────────────────────────┐
│                     app.js                         │
│         (Inicialización + navigateTo)              │
└──────┬───────────────────────────┬─────────────────┘
       │                           │
┌──────▼──────┐           ┌────────▼────────┐
│  router.js  │           │  navbar.js      │
│ (Despacha   │           │ (Componente     │
│  rutas)     │           │  persistente)   │
└──────┬──────┘           └─────────────────┘
       │ renderiza
┌──────▼──────────────────────────────────────────┐
│              Pages (Páginas)                     │
│  home / about / contacts / create / edit         │
└──────┬───────────────────────────────────────────┘
       │ consume
┌──────▼─────────────┐    ┌──────────────────────┐
│  services/api.js   │    │  utils/helpers.js     │
│  (Lógica API)      │    │  (loadHTML)           │
└──────┬─────────────┘    └──────────────────────┘
       │ usa
┌──────▼─────────────┐
│ services/          │
│ httpClient.js      │
│ (Axios + config)   │
└────────────────────┘
```

**Principios aplicados:**
- **Separación de responsabilidades**: cada archivo hace una sola cosa.
- **ES Modules nativos**: `import`/`export` sin bundler extra en desarrollo (Vite los sirve directamente).
- **Estado en localStorage**: no hay state manager global; el estado persiste en el navegador.

---

## 3. Estructura de Carpetas

```
example-spa-final/
│
├── index.html                        # Shell HTML de la SPA
├── package.json                      # Metadatos y dependencias
├── .env                              # Variables de entorno (Vite)
│
└── assets/
    ├── css/
    │   └── styles.css                # Estilos globales
    │
    └── js/
        ├── app.js                    # Punto de entrada JS
        ├── router.js                 # Sistema de rutas
        │
        ├── components/
        │   ├── navbar.js             # Componente: barra de navegación
        │   └── characterCard.js      # Componente: tarjeta de personaje
        │
        ├── pages/
        │   ├── home.js               # Página: listado de personajes
        │   ├── about.js              # Página: quiénes somos
        │   ├── contacts.js           # Página: formulario de contacto
        │   ├── createCharacter.js    # Página: crear personaje
        │   └── editCharacter.js      # Página: editar personaje
        │
        ├── services/
        │   ├── api.js                # Funciones de acceso a la API
        │   └── httpClient.js         # Instancia configurada de Axios
        │
        ├── utils/
        │   └── helpers.js            # Funciones utilitarias
        │
        └── views/
            ├── home.html             # Template HTML: home
            ├── about.html            # Template HTML: about
            ├── contacts.html         # Template HTML: contacto
            ├── createCharacter.html  # Template HTML: crear personaje
            └── editCharacter.html    # Template HTML: editar personaje
```

---

## 4. Configuración y Variables de Entorno

### ¿Qué es un archivo `.env`?

Un archivo `.env` (de *environment*) almacena **variables de configuración** separadas del código fuente. Esto permite cambiar la URL de la API, timeouts u otras configuraciones sin tocar ningún archivo `.js`, y también evita que datos sensibles (como API keys o contraseñas) queden expuestos en el repositorio.

### Cómo funciona con Vite

Vite lee automáticamente el archivo `.env` en la raíz del proyecto y expone las variables al código del navegador mediante el objeto `import.meta.env`.

**Regla clave:** solo las variables con el prefijo `VITE_` son accesibles desde el frontend. Las que no tienen ese prefijo existen solo en el proceso de Node (el servidor de Vite) y nunca llegan al browser — esto es una medida de seguridad intencional.

```
.env
├── VITE_API_URL=...        ✅ Accesible en el browser via import.meta.env.VITE_API_URL
├── VITE_CONTENT_TYPE=...   ✅ Accesible en el browser
├── VITE_TIME_OUT=...       ✅ Accesible en el browser
└── SECRET_KEY=...          ❌ NO accesible en el browser (sin prefijo VITE_)
```

### Paso a paso: crear el archivo `.env`

**1. Crear el archivo en la raíz del proyecto** (al mismo nivel que `package.json`):

```
example-spa-final/
├── .env          ← aquí
├── package.json
├── index.html
└── assets/
```

**2. Copiar y pegar el siguiente contenido:**

```env
VITE_API_URL=https://rickandmortyapi.com/api
VITE_CONTENT_TYPE=application/json
VITE_TIME_OUT=10000
```

**3. Guardar el archivo.** No necesita extensión adicional; el nombre es exactamente `.env`.

> 💡 En Windows el Explorador de archivos puede dar problemas al crear archivos que empiezan con punto. La forma más sencilla es crearlo desde la terminal:
> ```bash
> echo VITE_API_URL=https://rickandmortyapi.com/api > .env
> ```
> O directamente desde el editor de código (VS Code, etc.).

### Variables disponibles

| Variable            | Descripción                                         | Valor por defecto                         |
|---------------------|-----------------------------------------------------|-------------------------------------------|
| `VITE_API_URL`      | URL base de la Rick and Morty API                   | `https://rickandmortyapi.com/api`         |
| `VITE_CONTENT_TYPE` | Header `Content-Type` para todas las peticiones     | `application/json`                        |
| `VITE_TIME_OUT`     | Tiempo máximo de espera de respuesta (milisegundos) | `10000` (10 segundos)                     |

### Cómo se consumen en el código

En `httpClient.js` las variables se leen así:

```js
const API_URL      = import.meta.env.VITE_API_URL;
const CONTENT_TYPE = import.meta.env.VITE_CONTENT_TYPE;
const TIME_OUT     = import.meta.env.VITE_TIME_OUT;
```

En tiempo de **build de producción** (`npm run build`), Vite reemplaza estas expresiones por los valores reales directamente en el bundle generado, por lo que el archivo `.env` no se incluye en `/dist`.

### Archivo `.env.example`

Es buena práctica incluir en el repositorio un archivo `.env.example` con los nombres de las variables pero **sin valores reales**. Esto sirve como plantilla para cualquier persona que clone el proyecto:

```env
# .env.example — copia este archivo como .env y completa los valores
VITE_API_URL=
VITE_CONTENT_TYPE=
VITE_TIME_OUT=
```

```bash
# Al clonar el repo:
cp .env.example .env
# Luego editar .env con los valores correspondientes
```

### Múltiples entornos

Vite soporta distintos archivos `.env` según el entorno:

| Archivo           | Cuándo se carga                              |
|-------------------|----------------------------------------------|
| `.env`            | Siempre (base)                               |
| `.env.local`      | Siempre, pero ignorado por Git (local)       |
| `.env.development`| Solo en `npm run dev`                        |
| `.env.production` | Solo en `npm run build`                      |

En este proyecto solo se usa `.env` porque no hay diferencia entre entornos.

### Seguridad

> ⚠️ **`.env` debe estar en el `.gitignore`** para no subir credenciales al repositorio. En este proyecto la API de Rick and Morty es pública y no requiere autenticación, pero si en el futuro se agrega una API key, ese valor nunca debe aparecer en el código ni en Git.

El `.gitignore` del proyecto ya incluye:
```
.env
.env.local
.env.*.local
```

---

## 5. Punto de Entrada — `index.html`

**Archivo:** `index.html`

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SPA Vanilla JS</title>
    <link rel="stylesheet" href="./assets/css/styles.css">
</head>
<body>
    <div id="app">
        <header id="navbar"></header>
        <main id="content"></main>
    </div>
    <script type="module" src="./assets/js/app.js"></script>
</body>
</html>
```

Este archivo es el **shell estático** de la SPA. Nunca cambia después de la carga inicial. Contiene dos nodos clave que sirven como puntos de montaje:

| ID del elemento | Propósito |
|---|---|
| `#navbar` | Donde se inyecta el componente de navegación |
| `#content` | Donde se renderiza el contenido de cada página |

El script se carga con `type="module"`, lo que habilita el sistema de módulos ES nativos del navegador y es compatible con Vite.

---

## 6. Módulo Principal — `app.js`

**Archivo:** `assets/js/app.js`

Este es el **orquestador** de la aplicación. Se ejecuta una sola vez al cargar el DOM.

### Función `navigateTo(url)`

```js
export function navigateTo(url) {
    history.pushState(null, null, url);
    router();
}
```

**Descripción:** Navega a una URL sin recargar la página.

**Cómo funciona:**
1. `history.pushState()` actualiza la URL en la barra del navegador sin disparar una recarga.
2. Luego llama a `router()` para que renderice el componente correspondiente a esa URL.

**Exposición global:**
```js
window.navigateTo = navigateTo;
```
Se expone en `window` para que pueda ser llamada desde atributos `onclick` en el HTML dinámico (por ejemplo, en `characterCard.js`).

### Inicialización (`DOMContentLoaded`)

```js
window.addEventListener('DOMContentLoaded', async () => {
    await loadNavbar();    // 1. Monta la navbar
    router();              // 2. Renderiza la página actual

    // 3. Delega clics de links SPA
    document.body.addEventListener('click', event => {
        const target = event.target;
        if (target.matches('[data-link]')) {
            event.preventDefault();
            navigateTo(target.href);
        }
    });
});
```

**Flujo de arranque:**
1. Espera a que el DOM esté listo.
2. Carga el navbar (que es persistente entre rutas).
3. Llama al router para mostrar la página inicial.
4. Registra un listener de delegación de eventos para capturar todos los links con el atributo `data-link` y navegar sin recarga.

### Manejo de navegación del historial

```js
window.addEventListener('popstate', router);
```

Esto captura los eventos del botón **atrás/adelante** del navegador y re-ejecuta el router, manteniendo la SPA sincronizada con el historial.

---

## 7. Sistema de Routing — `router.js`

**Archivo:** `assets/js/router.js`

```js
const routes = {
    '/': renderHome,
    '/contacts': renderContacts,
    '/about': renderAbout,
    '/create': renderCreateCharacter,
    '/edit': renderEditCharacter
};

export async function router() {
    const path = window.location.pathname;
    const render = routes[path];
    if (render) {
        await render();
    } else {
        document.getElementById('content').innerHTML = `
            <section>
                <h2>404 - Página no encontrada</h2>
            </section>
        `;
    }
}
```

### Tabla de rutas

| Ruta | Función renderizadora | Descripción |
|---|---|---|
| `/` | `renderHome` | Listado de personajes |
| `/contacts` | `renderContacts` | Formulario de contacto |
| `/about` | `renderAbout` | Página informativa |
| `/create` | `renderCreateCharacter` | Formulario de creación |
| `/edit` | `renderEditCharacter` | Formulario de edición (requiere `?id=`) |
| Cualquier otra | — | Muestra mensaje 404 |

### Funcionamiento

El router es **basado en `pathname`**: lee `window.location.pathname`, busca la función correspondiente en el objeto `routes` y la ejecuta. Es un router simple de tabla de despacho (dispatch table pattern).

> **Nota sobre `/edit`:** Esta ruta lee el parámetro `id` desde la query string (`?id=123`), no desde el pathname. El router despacha a `renderEditCharacter` que internamente usa `URLSearchParams` para obtener el id.

---

## 8. Capa de Servicios

### 8.1 `httpClient.js`

**Archivo:** `assets/js/services/httpClient.js`

Centraliza la configuración de Axios. Es el único lugar donde se configura la instancia HTTP.

```js
const httpClient = axios.create({
    baseURL: API_URL,      // https://rickandmortyapi.com/api
    timeout: TIME_OUT,     // 10000 ms
    headers: {
        'Content-Type': CONTENT_TYPE  // application/json
    }
});
```

#### Interceptor de Request

```js
httpClient.interceptors.request.use(
    config => {
        console.log(`[REQUEST]: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    error => Promise.reject(error)
);
```

Antes de enviar cada petición, loguea en consola el método HTTP y la URL. Útil para debug en desarrollo.

#### Interceptor de Response

```js
httpClient.interceptors.response.use(
    response => response,
    error => {
        console.error('[API ERROR]:', error.response?.data || error.message);
        return Promise.reject(error);
    }
);
```

Captura cualquier error de respuesta (4xx, 5xx, timeouts) y lo loguea. Luego re-lanza el error para que la capa que llamó (`api.js`) pueda manejarlo.

### 8.2 `api.js`

**Archivo:** `assets/js/services/api.js`

```js
export async function getCharacters() {
    try {
        const response = await httpClient.get('/character');
        return response.data.results;
    } catch (error) {
        console.error(error);
        return [];  // Falla silenciosa: retorna array vacío
    }
}
```

Obtiene el listado de personajes del endpoint `/character`. En caso de error retorna un array vacío para que la UI no se rompa.

**Respuesta de la API (estructura):**

```json
{
  "info": { "count": 826, "pages": 42, "next": "...", "prev": null },
  "results": [
    {
      "id": 1,
      "name": "Rick Sanchez",
      "status": "Alive",
      "species": "Human",
      "gender": "Male",
      "image": "https://rickandmortyapi.com/api/character/avatar/1.jpeg"
    }
  ]
}
```

La función retorna únicamente el array `results`, descartando la info de paginación.

> **Limitación actual:** Solo carga la primera página (20 personajes). No hay paginación implementada.

---

## 9. Utilidades — `helpers.js`

**Archivo:** `assets/js/utils/helpers.js`

```js
export async function loadHTML(path) {
    try {
        const response = await fetch(path);
        if (!response.ok) {
            throw new Error(`Error cargando HTML: ${path}`);
        }
        return await response.text();
    } catch (error) {
        console.error(error);
        return '<h2>Error cargando contenido</h2>';
    }
}
```

### Función `loadHTML(path)`

Carga el contenido de un archivo HTML desde el servidor y lo retorna como string. Cada página la usa para cargar su template antes de adjuntar event listeners.

**Parámetros:**

| Parámetro | Tipo | Descripción |
|---|---|---|
| `path` | `string` | Ruta relativa al archivo `.html` a cargar |

**Retorna:** `Promise<string>` — el HTML como texto, o un mensaje de error si falla.

**Patrón de uso en páginas:**
```js
// 1. Carga e inyecta el HTML
content.innerHTML = await loadHTML('./assets/js/views/home.html');

// 2. DESPUÉS de inyectar, adjunta los event listeners
document.getElementById('btn-save').addEventListener('click', ...);
```

> ⚠️ **Orden crítico:** Los event listeners deben adjuntarse **después** de `loadHTML`, porque el HTML que contiene los elementos (`btn-save`, etc.) no existe en el DOM hasta ese momento.

---

## 10. Componentes Reutilizables

### 10.1 `navbar.js`

**Archivo:** `assets/js/components/navbar.js`

```js
export async function loadNavbar() {
    const navbar = document.getElementById('navbar');
    navbar.innerHTML = `
        <nav class="navbar">
            <a href="/" data-link>Home</a>
            <a href="/contacts" data-link>Contactos</a>
            <a href="/about" data-link>Quiénes Somos</a>
            <a href="#david">Quiénes Somos</a>
        </nav>
    `;
}
```

Inyecta la barra de navegación en el elemento `#navbar`. Se ejecuta **una sola vez** al inicio (en `app.js`) y permanece visible en todas las rutas.

Los links con `data-link` son interceptados por el listener de clics en `app.js` para navegar sin recarga. El link `href="#david"` es un anchor hash normal (no SPA).

### 10.2 `characterCard.js`

**Archivo:** `assets/js/components/characterCard.js`

```js
export function characterCard(character) {
    return `
        <article class="card">
            <img src="${character.image}" alt="${character.name}">
            <div class="card-body">
                <h3>${character.name}</h3>
                <p><strong>Status:</strong> ${character.status}</p>
                <p><strong>Species:</strong> ${character.species}</p>
                <button onclick="window.navigateTo('/edit?id=${character.id}')">
                    Editar
                </button>
            </div>
        </article>
    `;
}
```

Genera el HTML de una tarjeta de personaje como string. Recibe un objeto `character` y retorna HTML con los datos interpolados.

**Propiedades del objeto `character` usadas:**

| Propiedad | Tipo | Descripción |
|---|---|---|
| `id` | `number \| string` | Identificador. Los locales tienen prefijo `local_` |
| `name` | `string` | Nombre del personaje |
| `status` | `string` | Estado: `Alive`, `Dead`, `unknown` |
| `species` | `string` | Especie del personaje |
| `image` | `string` | URL de la imagen |

El botón "Editar" navega a `/edit?id={id}` usando `window.navigateTo` (expuesto globalmente en `app.js`).

---

## 11. Páginas (Pages)

Cada página sigue el mismo patrón:
1. Obtener el elemento `#content` del DOM.
2. Cargar el template HTML con `loadHTML`.
3. Hacer fetch de datos si es necesario.
4. Adjuntar event listeners a los elementos del template.

### 11.1 `home.js`

**Archivo:** `assets/js/pages/home.js`

Renderiza el listado completo de personajes combinando datos de la API con personajes locales y ediciones guardadas.

**Lógica de combinación de datos:**

```js
// 1. Personajes de la API
const characters = await getCharacters();

// 2. Personajes creados localmente
const localChars = JSON.parse(localStorage.getItem('customCharacters')) || [];

// 3. Ediciones hechas sobre personajes de la API
const apiEdits = JSON.parse(localStorage.getItem('apiEdits')) || {};

// 4. Aplica ediciones a los personajes de la API (spread sin mutar)
const apiChars = characters.map(c => ({
    ...c,
    ...(apiEdits[c.id] || {})
}));

// 5. Combina y renderiza
[...apiChars, ...localChars].map(c => characterCard(c)).join('')
```

El botón "+ Crear personaje" navega a `/create`.

### 11.2 `about.js`

**Archivo:** `assets/js/pages/about.js`

La página más simple del proyecto. Solo carga y muestra el template `about.html`. No requiere datos ni eventos.

```js
export async function renderAbout() {
    const content = document.getElementById('content');
    content.innerHTML = await loadHTML('./assets/js/views/about.html');
}
```

### 11.3 `contacts.js`

**Archivo:** `assets/js/pages/contacts.js`

Carga el formulario de contacto y registra el handler de submit.

```js
function initializeFormEvents() {
    const form = document.getElementById('contact-form');
    form.addEventListener('submit', handleSubmit);
}

function handleSubmit(event) {
    event.preventDefault();
    alert('Formulario enviado correctamente');
}
```

El formulario no envía datos a ningún servidor; solo muestra un `alert` de confirmación. En un entorno real, aquí iría una llamada a un servicio de backend.

### 11.4 `createCharacter.js`

**Archivo:** `assets/js/pages/createCharacter.js`

Permite al usuario crear un personaje nuevo que se guarda en `localStorage`.

**Campos del formulario:**

| ID del input | Campo | Obligatorio |
|---|---|---|
| `f-name` | Nombre | ✅ Sí |
| `f-species` | Especie | ✅ Sí |
| `f-gender` | Género | No |
| `f-status` | Estado | No |
| `f-image` | URL de imagen | No |

**Proceso de guardado:**
1. Lee los valores del formulario.
2. Valida que `name` y `species` no estén vacíos.
3. Crea el objeto personaje con un `id` único basado en `Date.now()` con prefijo `local_`.
4. Recupera el array `customCharacters` del localStorage (o lo inicializa vacío).
5. Agrega el nuevo personaje y lo guarda de vuelta.
6. Navega al home.

```js
const newCharacter = {
    id: 'local_' + Date.now(),
    name, species, gender, status,
    image: image || 'https://rickandmortyapi.com/api/character/avatar/unknown.jpeg'
};
```

Si no se provee imagen, usa un avatar genérico de la API de Rick and Morty.

### 11.5 `editCharacter.js`

**Archivo:** `assets/js/pages/editCharacter.js`

La página más compleja. Maneja la edición tanto de personajes locales como de la API, con estrategias de guardado distintas para cada caso.

**Flujo de carga:**

```
1. Carga el template editCharacter.html
2. Lee el ?id de la URL (URLSearchParams)
3. Busca el personaje en localStorage (customCharacters)
   ├── Si lo encuentra → usa ese objeto (isLocal = true)
   └── Si no lo encuentra → hace fetch a la API
       └── Aplica ediciones previas del apiEdits si existen
4. Rellena el formulario con los datos encontrados
5. Adjunta eventos de cancelar y guardar
```

**Flujo de guardado (btn-save):**

```
¿El personaje es local (isLocal)?
├── SÍ → Actualiza el objeto en el array customCharacters del localStorage
└── NO → Guarda solo los campos editados en apiEdits[id] del localStorage
         (la API externa NO se modifica)
```

Este diseño es una buena práctica: no intenta hacer PUT a una API de terceros que no lo permitiría, sino que almacena un "parche" local que se aplica al momento de mostrar los datos.

---

## 12. Vistas HTML (Templates)

Los archivos en `assets/js/views/` son **fragmentos HTML parciales**, no documentos completos. No tienen `<html>`, `<head>` ni `<body>`.

### `home.html`
```html
<section>
    <h1>Rick and Morty Characters</h1>
    <div id="characters-container" class="grid"></div>
</section>
```
Solo provee el contenedor. El contenido dinámico lo inyecta `home.js`.

### `about.html`
```html
<section>
    <h1>Quiénes Somos</h1>
    <p>Este proyecto de ejemplo que demuestra cómo construir una SPA...</p>
</section>
```

### `contacts.html`
```html
<section>
    <h1>Contacto</h1>
    <form id="contact-form">
        <input type="text" placeholder="Nombre" required>
        <input type="email" placeholder="Correo" required>
        <textarea placeholder="Mensaje"></textarea>
        <button type="submit">Enviar</button>
    </form>
</section>
```

### `createCharacter.html`
Formulario con cinco campos: nombre, especie, género (select), estado (select) e imagen. Incluye un div `#form-feedback` para mostrar errores de validación inline.

### `editCharacter.html`
Formulario con tres campos editables: nombre, especie y estado. Similar a `createCharacter.html` pero sin campo de imagen ni género.

---

## 13. Estilos — `styles.css`

**Archivo:** `assets/css/styles.css`

Los estilos son globales y minimalistas, aplicados a toda la aplicación.

### Navbar

```css
.navbar {
    background: #202329;
    padding: 1rem;
    display: flex;
    gap: 1rem;
}
.navbar a { color: white; text-decoration: none; }
```

Barra oscura con links blancos.

### Grid de tarjetas

```css
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}
```

Grid responsive que ajusta automáticamente el número de columnas según el ancho disponible. Cada columna tiene mínimo 250px.

### Tarjetas

```css
.card {
    background: white;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0px 3px 10px rgba(0,0,0,.1);
}
.card img { width: 100%; }
.card-body { padding: 1rem; }
```

### Formularios

```css
form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 400px;
}
input, textarea, button { padding: 1rem; }
```

---

## 14. Persistencia con localStorage

La aplicación usa `localStorage` para dos propósitos distintos:

### `customCharacters`

**Tipo:** `Array` de objetos personaje  
**Propósito:** Almacena los personajes creados por el usuario  
**Estructura:**
```json
[
  {
    "id": "local_1716900000000",
    "name": "Mi Personaje",
    "species": "Human",
    "gender": "Male",
    "status": "Alive",
    "image": "https://..."
  }
]
```

### `apiEdits`

**Tipo:** `Object` — mapa `id → parche`  
**Propósito:** Almacena ediciones hechas sobre personajes de la API sin modificarlos  
**Estructura:**
```json
{
  "1": { "name": "Rick Modificado", "species": "Human", "status": "Dead" },
  "5": { "name": "Jerry Renombrado" }
}
```

Al mostrar los personajes de la API, se aplica el parche con spread:
```js
const apiChars = characters.map(c => ({
    ...c,
    ...(apiEdits[c.id] || {})
}));
```

---

## 15. Flujo de Datos Completo

### Flujo: Cargar Home

```
Usuario visita "/"
    │
    ▼
router() → renderHome()
    │
    ├─► loadHTML('./views/home.html') → inyecta template en #content
    │
    ├─► getCharacters() → httpClient.get('/character')
    │       │
    │       ▼
    │   [REQUEST interceptor] → loguea la petición
    │       │
    │       ▼
    │   Rick and Morty API responde con 20 personajes
    │       │
    │       ▼
    │   [RESPONSE interceptor] → pasa la respuesta
    │       │
    │       ▼
    │   retorna response.data.results (array de 20)
    │
    ├─► localStorage.getItem('customCharacters') → personajes locales
    ├─► localStorage.getItem('apiEdits') → parches guardados
    │
    ▼
Combina: apiChars (con parches) + localChars
    │
    ▼
.map(characterCard).join('') → HTML de todas las tarjetas
    │
    ▼
container.innerHTML = HTML generado → se muestra en pantalla
```

### Flujo: Crear un Personaje

```
Usuario navega a "/create"
    │
    ▼
renderCreateCharacter()
    │
    ├─► loadHTML('./views/createCharacter.html')
    ├─► event listener en btn-save
    │
Usuario llena el formulario y hace clic en "Guardar"
    │
    ▼
Lee valores → valida (name + species obligatorios)
    │
    ▼
Crea objeto con id = "local_" + Date.now()
    │
    ▼
Lee customCharacters del localStorage (o [])
    │
    ▼
Agrega el nuevo personaje → guarda en localStorage
    │
    ▼
navigateTo('/') → vuelve al home (que re-lee localStorage)
```

---

## 16. Dependencias

### Dependencias de producción

| Paquete | Versión | Propósito |
|---|---|---|
| `axios` | `^1.9.0` | Cliente HTTP para llamadas a la API |

### Dependencias de desarrollo

| Paquete | Versión | Propósito |
|---|---|---|
| `vite` | `^6.3.5` | Servidor de desarrollo y bundler para producción |

**¿Por qué Axios y no `fetch` nativo?**  
Axios provee interceptores, timeout configurado, manejo automático de errores HTTP, y una instancia reutilizable centralizada. `fetch` nativo no tiene interceptores y requiere más código para las mismas funcionalidades.

---

## 17. Scripts disponibles

Definidos en `package.json`:

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con hot reload (alias de `vite`) |
| `npm start` | Igual que `npm run dev` |
| `npm run build` | Genera el bundle de producción en `/dist` |
| `npm run preview` | Sirve el build de producción localmente para previsualizar |

**Requisito de Node:** `>=18.0.0`

---

## 18. Guía de Inicio Rápido

```bash
# 1. Clonar o descomprimir el proyecto
cd example-spa-final

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev

# La app estará disponible en http://localhost:5173
```

> **Importante:** La app **debe servirse a través de Vite** (o cualquier servidor HTTP). Abrir `index.html` directamente como archivo (`file://`) causará errores de CORS al intentar cargar los archivos `.html` de las vistas con `fetch`.

### Para producción

```bash
npm run build
# Los archivos quedan en la carpeta /dist, listos para subir a cualquier hosting estático.
```

---

## 19. Limitaciones y Posibles Mejoras

### Limitaciones actuales

| Limitación | Descripción |
|---|---|
| Sin paginación | Solo carga los primeros 20 personajes de la API |
| Sin eliminación | No hay opción para borrar personajes locales |
| Formulario de contacto ficticio | No envía datos a ningún backend |
| Sin validación de imagen | No verifica que la URL de imagen sea válida |
| Router sin parámetros en pathname | `/edit/:id` no es posible; usa query string `?id=` |
| Sin manejo de errores en la UI | Los errores de API solo aparecen en consola |

### Posibles mejoras

- **Paginación:** Usar los parámetros `page` de la API y botones de siguiente/anterior.
- **Búsqueda/filtros:** Filtrar personajes por nombre, estado o especie usando los query params de la API.
- **Eliminar personajes:** Agregar botón de eliminar en las tarjetas de personajes locales.
- **Router con params:** Implementar parsing de rutas dinámicas como `/edit/:id`.
- **Manejo de errores en UI:** Mostrar mensajes de error visibles al usuario cuando la API falla.
- **Carga lazy:** Mostrar un spinner mientras se cargan los datos.
- **Tests:** Agregar pruebas unitarias para las funciones de `helpers.js`, `api.js` y el router.

---

*Documentación generada el 28 de mayo de 2026*
