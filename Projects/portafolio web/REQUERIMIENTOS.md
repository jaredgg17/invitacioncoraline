# Documento de Requerimientos — Portafolio Web Personal
**Proyecto:** Portfolio Web de Jared Galeana  
**Referencia visual:** infiniteyay.com (adaptado a dark mode + developer portfolio)  
**Stack:** React + Vite, JavaScript, Tailwind CSS, GSAP  
**Fecha:** Junio 2026

---

## 1. Visión General

Portafolio web personal para Jared Galeana, estudiante de Ingeniería en Desarrollo y Gestión de Software. El sitio adopta el estilo **editorial / magazine** de infiniteyay.com: layout en split, tipografía display masiva, galería de proyectos con imágenes prominentes y títulos minimalistas. Se adapta a dark mode y se le agregan animaciones de parallax en el scroll.

---

## 2. Referencia Visual Analizada

A partir de las capturas de infiniteyay.com se identifican estos patrones de diseño:

| Elemento | infiniteyay.com | Adaptación para Jared |
|----------|----------------|----------------------|
| Fondo | Blanco (#fff) | Negro (#0a0a0a) — dark mode |
| Texto | Negro masivo | Blanco masivo |
| Hero | Split 50/50: imagen izq · texto der | Split 50/50: screenshot proyecto izq · nombre der |
| Navegación | "01 COLLECTIONS · 02 FEATURED WORK · 03 DROP 001" | "01 PROJECTS · 02 ABOUT · 03 CONTACT" |
| Secciones | Numeradas con círculo: `(01) FEATURED COLLECTIONS` | Igual: `(01) PROJECTS` |
| Grid proyectos | 3 columnas, imagen grande, título debajo en caps | Igual, con stack badges |
| Featured work | Imagen full-width | Proyecto destacado full-width |
| Tipografía | Display ultra bold, nombre ocupa toda la mitad | Igual con Space Grotesk o similar |
| Scroll effect | Sin animaciones | Parallax lento en imágenes del hero y secciones |
| Botón contacto | Pill con punto animado + "CONTACT" | Igual, color acento |

---

## 3. Stack Técnico

| Capa | Tecnología |
|------|-----------|
| Framework | React 18 + Vite |
| Lenguaje | JavaScript (ES2022+) |
| Estilos | Tailwind CSS v3 |
| Animaciones | GSAP + ScrollTrigger (parallax, reveal) |
| Hosting sugerido | Vercel |
| Tipografía | Google Fonts: **Bebas Neue** o **Space Grotesk Black** (headings masivos) + **Inter** (body) |
| Íconos | Lucide React |

---

## 4. Paleta de Colores (Dark Mode)

| Variable | Valor | Uso |
|----------|-------|-----|
| `--bg` | `#0a0a0a` | Fondo principal |
| `--bg-card` | `#111111` | Fondo cards y secciones alternadas |
| `--accent` | `#e8ff00` | Color signature: botón contact, punto animado, hover |
| `--text` | `#f0f0f0` | Texto principal |
| `--text-muted` | `#666666` | Títulos de proyectos, labels |
| `--border` | `#1e1e1e` | Divisores entre secciones y columnas |

---

## 5. Tipografía

- **Display / Headings (nombre, títulos de sección):** `Bebas Neue` — condensada, ultra bold, impacto máximo. Alternativa: `Space Grotesk` weight 700.
- **Body / Labels / Nav:** `Inter` — limpia, legible.
- **Estilo de texto:** TODO EN MAYÚSCULAS para navegación, labels de proyectos y encabezados de sección (como en infiniteyay.com).

---

## 6. Estructura de la Página (SPA, scroll vertical)

### 6.1 Navbar

- Posición: fija en la parte superior, `z-50`
- Layout: `[Logo "JG"] -------- [01 PROJECTS · 02 ABOUT · 03 CONTACT] ---- [● CONTACT]`
- Logo: `"JG"` en Bebas Neue, blanco
- Links numerados en mayúsculas, font Inter, tracking amplio (`letter-spacing: 0.1em`)
- Botón CONTACT: pill con punto circular animado (pulsing dot) en color acento
- Sin fondo al inicio; al hacer scroll > 80px: `background: rgba(10,10,10,0.9)` + `backdrop-filter: blur(12px)` + `border-bottom: 1px solid #1e1e1e`
- Mobile: hamburger → overlay fullscreen con los links en vertical

---

### 6.2 Hero — SECCIÓN PRINCIPAL

**Este es el elemento más importante. Replicar el split layout de infiniteyay.com.**

Layout: dos columnas de igual ancho (`50vw` cada una), `height: 100vh`

**Columna Izquierda (imagen):**
- Ocupa exactamente la mitad de la pantalla, altura completa
- Contiene la imagen/screenshot del proyecto destacado o una foto del desarrollador
- La imagen cubre todo el área (`object-fit: cover`)
- **Efecto parallax:** al hacer scroll hacia abajo, la imagen se mueve más lento que la página (`y: 0` → `y: -15%` con GSAP ScrollTrigger `scrub: true`). Esto crea la sensación de "ir más despacio" que pidió el usuario.
- Borde derecho sutil: `border-right: 1px solid #1e1e1e`
- Placeholder: gradiente diagonal oscuro con texto "[ foto / screenshot ]"

**Columna Derecha (texto):**
- Padding: `40px` en todos los lados
- Layout interno en flex column, justify-between (texto arriba, links abajo)
- **Nombre:** `"JARED GALEANA"` en Bebas Neue, tamaño enorme (`clamp(72px, 8vw, 120px)`), blanco, line-height 0.9, ocupando casi toda la columna de arriba a abajo
- **Subtítulo:** `"SOFTWARE ENGINEERING STUDENT"` en Inter, tamaño pequeño, muted, letter-spacing amplio — colocado justo debajo del nombre
- **Sección de links rápidos** (al fondo de la columna), dividida en 3 sub-columnas como en infiniteyay:
  ```
  PROJECTS          TOOLS             SOCIAL
  ─────────         ──────            ──────
  Project 1         React             GitHub
  Project 2         JavaScript        LinkedIn
  Project 3         Three.js          Email
  ```
- Estos links son anchor a secciones o externos

**Animación de entrada:**
- El nombre entra con clip-path: `inset(0 100% 0 0)` → `inset(0 0% 0 0)` (texto se revela de izquierda a derecha)
- El subtítulo hace fade-in con delay de 0.3s
- Los links del fondo hacen fade-in con delay 0.6s
- Todo al montar (no en scroll), duración 1s, ease `power4.out`

---

### 6.3 Sección 01 — PROJECTS (Galería)

Header de sección (como en infiniteyay):
```
(01) PROJECTS
```
El `(01)` está en un círculo con border, el texto `PROJECTS` en Bebas Neue grande.

**Grid de proyectos:**
- 3 columnas en desktop, 2 en tablet, 1 en mobile
- Cada celda tiene un divisor: `border: 1px solid #1e1e1e` entre celdas (no cards con sombra — estilo más editorial / tabla)
- Cada ítem:
  - Imagen del proyecto con `aspect-ratio: 4/5` (más cuadrada/vertical, como en el sitio ref)
  - Al hover: ligero zoom `scale(1.02)` en la imagen con `overflow: hidden`
  - Título del proyecto debajo, en Inter, MAYÚSCULAS, `letter-spacing: 0.08em`, color muted
  - Stack de tecnologías: pequeños labels en muted justo debajo del título
  - Click en la tarjeta → abre modal o link a demo/repo

**Proyecto destacado (featured):**
- El primer o más importante proyecto va full-width antes del grid (como la sección "02 FEATURED WORK")
- Imagen ocupa el 100% del ancho con `height: 60vh`, `object-fit: cover`
- Nombre del proyecto en overlay en la esquina inferior izquierda
- **Parallax en esta imagen también:** misma técnica GSAP, la imagen se mueve más lento que el scroll

**Animación reveal del grid:**
- Al entrar al viewport, cada imagen hace `opacity: 0` → `1` con stagger de 0.1s entre columnas
- Duración 0.6s, ease `power2.out`

---

### 6.4 Sección 02 — ABOUT

Header: `(02) ABOUT`

Layout: dos columnas en desktop
- Izquierda: foto de perfil rectangular (portrait), misma proporción que las imágenes del grid
- Derecha: texto

Texto:
```
SOFTWARE ENGINEERING STUDENT
───────────────────────────────
Soy Jared Galeana, estudiante de Ingeniería 
en Desarrollo y Gestión de Software.

Me especializo en desarrollo web frontend —
interfaces modernas con React y JavaScript.
Apasionado por el buen diseño y la interacción.

Actualmente buscando oportunidades para trabajar
en proyectos reales y seguir creciendo.

SKILLS: React · JavaScript · Tailwind CSS ·
Three.js · Node.js · Git · Android Studio
```

---

### 6.5 Sección 03 — CONTACT

Header: `(03) CONTACT`

Layout minimalista:
- Texto grande: `"LET'S WORK TOGETHER"` en Bebas Neue, tamaño muy grande
- Email en texto grande y clickeable: `jared1709.xd@gmail.com`
- Links sociales en formato label: `GITHUB →` · `LINKEDIN →`
- Formulario simple opcional (nombre, email, mensaje) + botón send

---

### 6.6 Footer

- Una sola línea: `JARED GALEANA © 2026` a la izquierda · links sociales a la derecha
- `border-top: 1px solid #1e1e1e`
- Todo en muted, minimalista

---

## 7. Animaciones de Scroll

| Efecto | Dónde | Implementación |
|--------|-------|----------------|
| **Parallax lento (efecto "ir más despacio")** | Imagen del hero, imagen featured project | GSAP ScrollTrigger `scrub: 1`, `y: 0 → -15%` en la imagen |
| **Reveal de texto** | Nombre en hero | GSAP clip-path reveal |
| **Fade-in stagger** | Grid de proyectos al entrar viewport | GSAP ScrollTrigger `start: "top 85%"` |
| **Fade-in simple** | Sección About, Contact | GSAP `opacity 0→1 + y 30→0` |
| **Navbar blur** | Al hacer scroll > 80px | JS scroll listener |

El efecto parallax es la estrella: la imagen del hero se mueve más despacio que el scroll, creando profundidad y sensación de calidad inmediata.

---

## 8. Estructura de Archivos

```
portfolio/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/
│   │   └── images/
│   │       ├── hero-placeholder.jpg
│   │       └── projects/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx            ← split layout + parallax
│   │   ├── Projects.jsx        ← grid editorial + featured full-width
│   │   ├── ProjectCard.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── projects.js
│   ├── hooks/
│   │   └── useParallax.js      ← hook para parallax reutilizable
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   └── main.jsx
```

---

## 9. Datos Placeholder de Proyectos

```js
export const projects = [
  {
    id: 1,
    title: "PROJECT ONE",
    description: "Descripción del proyecto.",
    stack: ["React", "JavaScript", "Tailwind"],
    image: null,
    demo: "#",
    github: "#",
    featured: true,   // ← este va full-width al inicio
  },
  { id: 2, title: "PROJECT TWO", stack: ["React", "Node.js"], image: null, demo: "#", github: "#", featured: false },
  { id: 3, title: "PROJECT THREE", stack: ["JavaScript", "Three.js"], image: null, demo: "#", github: "#", featured: false },
  { id: 4, title: "PROJECT FOUR", stack: ["React", "Tailwind"], image: null, demo: "#", github: "#", featured: false },
];
```

---

## 10. Out of Scope (v1)

- Backend propio / base de datos
- Blog
- Three.js en el hero (posible v2)
- i18n / múltiples idiomas
- CMS para proyectos

---

## 11. Criterios de Aceptación

| # | Criterio |
|---|---------|
| 1 | El hero tiene split layout: imagen izquierda, nombre enorme derecha |
| 2 | La imagen del hero hace parallax (se mueve más lento que el scroll) |
| 3 | Navegación con números: `01 PROJECTS · 02 ABOUT · 03 CONTACT` |
| 4 | Headers de sección con número en círculo: `(01) PROJECTS` |
| 5 | Grid de proyectos estilo editorial (divisores, sin shadow-cards) |
| 6 | El proyecto featured va full-width con parallax también |
| 7 | Todo el sitio funciona en mobile |
| 8 | Sin errores en consola |
| 9 | Deploy funcional en Vercel |
| 10 | La data de proyectos se edita fácilmente en `src/data/projects.js` |
