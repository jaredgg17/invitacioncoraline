# Prompt para Claude Code — Portfolio Web de Jared Galeana
> Copia y pega este prompt completo en Claude Code.

---

Eres un desarrollador web fullstack experto. Construye desde cero el portafolio web de **Jared Galeana**, estudiante de Ingeniería en Desarrollo y Gestión de Software.

El estilo visual de referencia es **infiniteyay.com**: layout editorial tipo magazine, tipografía display masiva, grid de imágenes prominente, hero en split de dos columnas. Lo adaptamos a **dark mode** y le agregamos **efecto parallax en el scroll** (las imágenes se mueven más despacio que la página).

---

## STACK

- **React 18 + Vite**
- **JavaScript** (no TypeScript)
- **Tailwind CSS v3**
- **GSAP + ScrollTrigger** para parallax y reveal animations
- **Lucide React** para íconos
- Google Fonts: `Bebas Neue` (display, headings) + `Inter` (body, labels)

Instala con:
```bash
npm create vite@latest portfolio -- --template react
cd portfolio
npm install gsap lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

---

## PALETA Y TIPOGRAFÍA

En `src/styles/globals.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&display=swap');

*, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }

body {
  background: #0a0a0a;
  color: #f0f0f0;
  font-family: 'Inter', sans-serif;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}

:root {
  --bg: #0a0a0a;
  --bg-alt: #111111;
  --accent: #e8ff00;
  --text: #f0f0f0;
  --muted: #555555;
  --border: #1e1e1e;
}

h1, h2, h3 { font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.02em; }

::selection { background: #e8ff0025; color: #e8ff00; }

::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: #0a0a0a; }
::-webkit-scrollbar-thumb { background: #222; border-radius: 3px; }
```

En `tailwind.config.js`:
```js
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#e8ff00',
        muted: '#555555',
        border: '#1e1e1e',
        'bg-alt': '#111111',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
    },
  },
};
```

---

## ESTRUCTURA DE ARCHIVOS

Crea exactamente:
```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── About.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── projects.js
├── hooks/
│   └── useParallax.js
├── styles/
│   └── globals.css
├── App.jsx
└── main.jsx
```

---

## COMPONENTE: Navbar

```jsx
// Navbar.jsx
// Barra de navegación fija con estilo editorial numerado.
// Se vuelve opaca al hacer scroll. Incluye botón CONTACT con pulsing dot.
```

Requerimientos:
- `position: fixed`, top 0, width 100%, z-50
- Layout flex: `[JG]` izquierda · `[01 PROJECTS  02 ABOUT  03 CONTACT]` centro · `[● CONTACT]` derecha
- Fondo: transparente por defecto. Al scroll > 80px: `background: rgba(10,10,10,0.92)` + `backdrop-filter: blur(14px)` + `border-bottom: 1px solid #1e1e1e`
- Logo "JG": font-family Bebas Neue, font-size 24px, color white, sin subrayado
- Links numerados: texto como `"01 PROJECTS"` en Inter, font-size 12px, letter-spacing `0.12em`, color `#666`, hover color white. Transition 150ms
- Botón CONTACT (derecha):
  - Pill con border `1px solid #333`, padding `8px 16px`, border-radius `999px`
  - Contiene: punto circular `8px` color acento con animación `pulse` (CSS keyframe `opacity 1→0.3→1` de 1.5s infinito)
  - Texto "CONTACT" en Inter 12px, letter-spacing amplio
  - Hover: border color acento
- Mobile (< 768px): ocultar links del centro, mostrar hamburger icon (Lucide `Menu`). Al click, mostrar overlay fullscreen `#0a0a0a` con los links en vertical, font-size grande
- Implementar scroll listener con `useEffect`:
```js
useEffect(() => {
  const handler = () => setScrolled(window.scrollY > 80);
  window.addEventListener('scroll', handler);
  return () => window.removeEventListener('scroll', handler);
}, []);
```

---

## COMPONENTE: Hero

```jsx
// Hero.jsx
// Split 50/50: imagen izquierda con parallax, nombre + info derecha.
// Es la sección más impactante del sitio.
```

**Layout:** `display: grid; grid-template-columns: 1fr 1fr; height: 100vh;`

**Columna izquierda — imagen con parallax:**
```jsx
// Envolver la imagen en un div con overflow:hidden (altura 100%)
// La imagen dentro tiene height: 120% para dar margen al parallax
// GSAP mueve la imagen con scrub
<div className="overflow-hidden h-full" ref={imageWrapperRef}>
  <div ref={imageRef} style={{ height: '120%', marginTop: '-10%' }}>
    {/* imagen o placeholder */}
  </div>
</div>
```

Implementar parallax con GSAP ScrollTrigger en `useEffect`:
```js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

// En el useEffect del Hero:
gsap.to(imageRef.current, {
  y: '15%',           // se mueve menos que el scroll → efecto parallax
  ease: 'none',
  scrollTrigger: {
    trigger: sectionRef.current,
    start: 'top top',
    end: 'bottom top',
    scrub: 1,           // scrub: suavidad del parallax (1 = con inercia)
  },
});
```

Placeholder si no hay imagen:
```jsx
<div style={{
  background: 'linear-gradient(160deg, #141414 0%, #0a0a0a 100%)',
  width: '100%', height: '100%',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
}}>
  <span style={{ color: '#333', fontFamily: 'Inter', fontSize: '13px', letterSpacing: '0.1em' }}>
    [ FOTO / SCREENSHOT ]
  </span>
</div>
```

**Columna derecha — contenido:**
- `padding: 40px`, `display: flex; flex-direction: column; justify-content: space-between`
- **Bloque superior:**
  - Nombre: `"JARED"` y `"GALEANA"` en líneas separadas, Bebas Neue, `font-size: clamp(72px, 7.5vw, 128px)`, line-height 0.88, color white
  - Subtítulo inmediatamente debajo: `"SOFTWARE ENGINEERING STUDENT"` en Inter, 11px, letter-spacing `0.15em`, color `#555`
- **Bloque inferior (links rápidos):** 3 sub-columnas en flex row, `border-top: 1px solid #1e1e1e`, padding-top 24px
  ```
  PROJECTS          STACK             SOCIAL
  ──────────        ──────            ──────
  Project 1         React             GitHub →
  Project 2         JavaScript        LinkedIn →
  Project 3         Three.js          Email →
  ```
  - Cada columna: label en Inter 10px, letter-spacing `0.12em`, color `#444` + items en Inter 12px, color `#888`, hover color white

**Animación de entrada (al montar, no en scroll):**
```js
// Nombre: clip-path reveal de izquierda a derecha
gsap.fromTo(nameRef.current,
  { clipPath: 'inset(0 100% 0 0)' },
  { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.out' }
);
// Subtítulo: fade-in con delay
gsap.fromTo(subtitleRef.current,
  { opacity: 0, y: 10 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 }
);
// Links del fondo: fade-in con delay
gsap.fromTo(linksRef.current,
  { opacity: 0 },
  { opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.9 }
);
```

**Mobile:** en `< 768px`, cambiar a una sola columna: imagen arriba (40vh), nombre + info abajo.

---

## COMPONENTE: Projects

```jsx
// Projects.jsx
// Sección de proyectos estilo editorial:
// - Header numerado (01)
// - Proyecto featured full-width con parallax
// - Grid 3 columnas estilo galería
```

**Header de sección:**
```jsx
<div className="flex items-center gap-4 px-8 py-6 border-b border-border">
  <span style={{ border: '1px solid #333', borderRadius: '50%', width: 32, height: 32,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 12, color: '#555', fontFamily: 'Inter' }}>
    01
  </span>
  <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 20, letterSpacing: '0.1em', color: '#f0f0f0' }}>
    PROJECTS
  </h2>
</div>
```

**Proyecto Featured (full-width):**
- Tomar el proyecto con `featured: true` de `projects.js`
- Contenedor: `width: 100%`, `height: 60vh`, `overflow: hidden`, `position: relative`
- Imagen con parallax (misma técnica GSAP que en el hero, `y: 0 → -12%`, `scrub: 1.5`)
- Overlay en la esquina inferior izquierda con el nombre del proyecto + stack
- `border-bottom: 1px solid #1e1e1e`

**Grid de proyectos:**
- `display: grid; grid-template-columns: repeat(3, 1fr)` en desktop
- `grid-template-columns: repeat(2, 1fr)` en tablet
- `grid-template-columns: 1fr` en mobile
- Cada celda separada por `border: 1px solid #1e1e1e` (estilo tabla/editorial, NO cards con shadow)
- Al entrar al viewport: `opacity: 0 → 1` con stagger 0.08s (GSAP ScrollTrigger)

---

## COMPONENTE: ProjectCard

```jsx
// ProjectCard.jsx
// Props: { title, stack, image, demo, github }
// Estilo editorial: imagen grande, título minúsculo debajo, sin sombras ni borders redondeados
```

Estructura:
```jsx
<div className="group cursor-pointer" onClick={() => window.open(demo, '_blank')}>
  {/* Imagen */}
  <div className="overflow-hidden" style={{ aspectRatio: '4/5' }}>
    {image
      ? <img src={image} alt={title} loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
      : <PlaceholderImage label={title} />
    }
  </div>
  
  {/* Info debajo */}
  <div className="p-4">
    <p style={{ fontFamily: 'Inter', fontSize: 11, letterSpacing: '0.1em',
      color: '#666', textTransform: 'uppercase', marginBottom: 4 }}>
      {title}
    </p>
    <div className="flex gap-2 flex-wrap">
      {stack.map(s => (
        <span key={s} style={{ fontSize: 10, color: '#444', letterSpacing: '0.05em' }}>{s}</span>
      ))}
    </div>
  </div>
</div>
```

Placeholder de imagen cuando `image` es null:
```jsx
function PlaceholderImage({ label }) {
  return (
    <div style={{
      width: '100%', height: '100%',
      background: 'linear-gradient(135deg, #141414, #0d0d0d)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <span style={{ color: '#2a2a2a', fontSize: 11, fontFamily: 'Inter',
        letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        {label}
      </span>
    </div>
  );
}
```

---

## COMPONENTE: About

```jsx
// About.jsx
// (02) ABOUT — dos columnas: foto izquierda, bio derecha
```

- Header numerado `(02) ABOUT`
- Grid 2 columnas en desktop, 1 en mobile
- Foto: misma proporción que ProjectCard (`aspect-ratio: 4/5`), placeholder con gradiente
- Texto:
  ```
  SOFTWARE ENGINEERING STUDENT
  ──────────────────────────────
  Soy Jared Galeana, estudiante de Ingeniería
  en Desarrollo y Gestión de Software.
  
  Me especializo en desarrollo web frontend —
  interfaces con React y JavaScript.
  
  STACK: React · JavaScript · Tailwind CSS ·
         Three.js · Node.js · Git
  ```
- Animación: columna izq desde `x: -30, opacity: 0` y der desde `x: 30, opacity: 0` al entrar viewport

---

## COMPONENTE: Contact

```jsx
// Contact.jsx
// (03) CONTACT — minimal, texto grande, links directos
```

- Header numerado `(03) CONTACT`
- Texto enorme: `"LET'S WORK\nTOGETHER"` en Bebas Neue, `clamp(64px, 8vw, 120px)`, blanco
- Email: `jared1709.xd@gmail.com` en Inter, grande, clickeable (`mailto:`), hover color acento
- Links:
  - `GITHUB →` → placeholder
  - `LINKEDIN →` → placeholder
- Formulario simple (nombre, email, mensaje):
  - Inputs: fondo `#111`, border `#1e1e1e`, focus border acento, texto blanco, sin border-radius excesivo (4px máximo)
  - Botón: fondo acento, texto negro, Bebas Neue, tracking amplio, hover `brightness(0.9)`
  - Integrar con Formspree: dejar `YOUR_FORM_ID` como placeholder con comentario
- Animación fade-in al entrar viewport

---

## COMPONENTE: Footer

- `border-top: 1px solid #1e1e1e`, padding `24px 40px`
- Flex row: `JARED GALEANA © 2026` izquierda · `GITHUB · LINKEDIN` derecha
- Todo Inter 11px, color muted, hover white
- En mobile: centrado, columna

---

## HOOK: useParallax.js

```js
// useParallax.js
// Hook reutilizable para efecto parallax con GSAP ScrollTrigger.
// Uso: const { wrapperRef, imageRef } = useParallax({ intensity: 15 });
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export function useParallax({ intensity = 15, scrub = 1.2 } = {}) {
  const wrapperRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const image = imageRef.current;
    if (!wrapper || !image) return;

    // La imagen es más alta que el wrapper para tener margen de movimiento
    gsap.set(image, { height: `${100 + intensity}%`, marginTop: `-${intensity / 2}%` });

    const ctx = gsap.context(() => {
      gsap.to(image, {
        y: `${intensity}%`,
        ease: 'none',
        scrollTrigger: {
          trigger: wrapper,
          start: 'top bottom',
          end: 'bottom top',
          scrub,
        },
      });
    });

    return () => ctx.revert();
  }, [intensity, scrub]);

  return { wrapperRef, imageRef };
}
```

Uso en Hero.jsx y en el proyecto featured:
```jsx
const { wrapperRef, imageRef } = useParallax({ intensity: 12, scrub: 1 });

<div ref={wrapperRef} className="overflow-hidden h-full">
  <div ref={imageRef}>
    <img src={heroImage} alt="Hero" className="w-full h-full object-cover" />
  </div>
</div>
```

---

## DATOS: src/data/projects.js

```js
export const projects = [
  {
    id: 1,
    title: "PROJECT ONE",
    description: "Descripción del proyecto. Reemplazar con tu proyecto real.",
    stack: ["React", "JavaScript", "Tailwind CSS"],
    image: null,  // reemplazar con: '/images/projects/project-1.jpg'
    demo: "#",    // reemplazar con URL real
    github: "#",  // reemplazar con URL real
    featured: true,   // ← este va full-width al inicio de la sección
  },
  {
    id: 2,
    title: "PROJECT TWO",
    description: "Descripción del proyecto.",
    stack: ["React", "Node.js"],
    image: null,
    demo: "#",
    github: "#",
    featured: false,
  },
  {
    id: 3,
    title: "PROJECT THREE",
    description: "Descripción del proyecto.",
    stack: ["JavaScript", "Three.js"],
    image: null,
    demo: "#",
    github: "#",
    featured: false,
  },
  {
    id: 4,
    title: "PROJECT FOUR",
    description: "Descripción del proyecto.",
    stack: ["React", "Tailwind CSS"],
    image: null,
    demo: "#",
    github: "#",
    featured: false,
  },
];
```

---

## App.jsx

```jsx
import './styles/globals.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#0a0a0a', color: '#f0f0f0', minHeight: '100vh' }}>
      <Navbar />
      <main>
        <section id="hero"><Hero /></section>
        <section id="projects"><Projects /></section>
        <section id="about"><About /></section>
        <section id="contact"><Contact /></section>
      </main>
      <Footer />
    </div>
  );
}
```

---

## index.html — <head>

```html
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta name="description" content="Jared Galeana — Software Engineering Student & Frontend Developer" />
<meta property="og:title" content="Jared Galeana · Portfolio" />
<meta property="og:description" content="Frontend Developer · React · JavaScript" />
<title>Jared Galeana · Portfolio</title>
```

---

## INSTRUCCIONES FINALES

1. Crea todos los archivos de la estructura indicada.
2. Todos los textos editables (nombre, email, links, proyectos) deben estar en `src/data/` o como constante al inicio del componente — nunca hardcodeados en medio del JSX.
3. Comentar cada componente: qué hace, qué props recibe.
4. Probar con `npm run dev` antes de terminar. No debe haber errores en consola.
5. Al finalizar, mostrar la lista de archivos creados y los comandos para correr y hacer deploy:
   ```bash
   npm run dev        # desarrollo local
   npm run build      # build de producción
   # Deploy: push a GitHub → conectar a Vercel → deploy automático
   ```

El resultado debe verse como infiniteyay.com pero en dark mode, con los proyectos de Jared en lugar del arte visual, y con el efecto parallax lento en las imágenes al hacer scroll.
