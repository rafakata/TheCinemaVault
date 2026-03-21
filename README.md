# TheCinemaVault - Technical Documentation

Este repositorio contiene el código fuente de **TheCinemaVault**, una plataforma web diseñada para la exploración cinematográfica y gestión personalizada de galerías de películas, permitiendo a los usuarios descubrir títulos y administrar sus favoritos.

## ⛓️ Enlace desplegado
https://thecinemavault.onrender.com

## 🛠️ Stack Tecnológico Core

- **Framework de Servidor:** [Express 4.22.1](https://expressjs.com/) para la gestión de rutas y lógica backend.
- **Motor de Plantillas:** [EJS 5.0.1](https://ejs.co/) utilizado para el renderizado de vistas dinámicas y componentes reutilizables (partials).
- **Persistencia de Datos:** Sistema de archivos mediante archivos **JSON** (`peliculas.json`, `users.json`) para una gestión de datos ligera y portátil.
- **Middleware:** `cookie-parser` y utilidades de Express para la gestión de sesiones y autenticación de usuarios.
- **Estilos:** CSS3 nativo con un enfoque en diseño responsivo y tematización oscura.

## 🎨 Identidad Visual e Implementación (CSS)

La interfaz de TheCinemaVault apuesta por una estética cinematográfica premium:

- **Paleta de Colores:**
  - **Fondo Principal:** `#141414` (Negro Netflix para inmersión visual).
  - **Acento (Botones/Links):** `#E50914` (Rojo vibrante para llamadas a la acción).
  - **Texto:** `#FFFFFF` (Blanco) y `#B3B3B3` (Gris suave para metadatos).
- **Estética Técnica:**
  - **Flexbox & Grid:** Implementación de layouts flexibles en `pelicula.css` y `style.css` para la rejilla de pósteres.
  - **Interactividad:** Efectos de hover en tarjetas de películas y transiciones suaves en menús de navegación.

## 📂 Estructura del Proyecto

La organización del código sigue un patrón funcional dividido por responsabilidades:

```text
thecinemavault/
├── bin/                # Script de arranque del servidor (www)
├── data/               # Persistencia de datos (peliculas.json, users.json)
├── public/             # Recursos estáticos
│   ├── images/         # Imágenes de equipo y recursos SVG
│   ├── javascripts/    # Lógica de cliente (interacción UI)
│   └── stylesheets/    # CSS modular (pelicula.css, contacto.css, theme.css)
├── routes/             # Controladores de ruta (index.js, users.js, auth.js)
├── views/              # Plantillas EJS (index, login, migaleria, pelicula)
│   └── partials/       # Componentes reutilizables (footer, main-menu)
├── app.js              # Configuración y middlewares globales
└── package.json        # Dependencias y scripts
```
## 🏗️ Arquitectura y Funcionalidades Web

La plataforma está estructurada técnicamente para ofrecer una experiencia de usuario fluida y profesional:

* **Catálogo Dinámico:** Motor de búsqueda y filtrado que consume datos estructurados desde el servidor para mostrar detalles específicos de cada película.
* **Sistema de Autenticación:** Flujo completo de login y registro gestionado a través de rutas dedicadas (`auth.js`), permitiendo acceso a áreas privadas.
* **Galería Personalizada:** Funcionalidad de "Mi Galería" que permite a los usuarios autenticados gestionar su lista propia de películas.
* **Vistas de Detalle:** Renderizado dinámico de fichas técnicas mediante `pelicula.ejs`, optimizando la carga de metadatos cinematográficos.
* **Formulario de Contacto:** Sección de soporte con validaciones de lado de cliente y servidor definida en `contacto.css/ejs`.

## ⚙️ Configuración y Scripts

Comandos definidos en el `package.json` para la gestión del ciclo de vida del proyecto:

### `npm install`
Instala todas las dependencias necesarias, incluyendo los módulos de Express y el motor EJS.

### `npm start`
Inicia el servidor Node.js ejecutando el archivo `./bin/www`, haciendo que la aplicación esté disponible en el entorno local.

---
**Desarrollado por:** Rafael Medina Quelle
