// projects.js
// Fuente única de datos de los proyectos del portafolio.
// Edita aquí para añadir / quitar proyectos. El proyecto con `featured: true`
// se muestra full-width al inicio de la sección PROJECTS.
//
// Para usar una imagen real: coloca el archivo en `public/images/projects/`
// y pon `image: '/images/projects/mi-proyecto.jpg'`.

export const projects = [
  {
    id: 1,
    title: 'PROJECT ONE',
    description: 'Descripción del proyecto. Reemplazar con tu proyecto real.',
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    image: null, // reemplazar con: '/images/projects/project-1.jpg'
    demo: '#', // reemplazar con URL real
    github: '#', // reemplazar con URL real
    featured: true, // ← este va full-width al inicio de la sección
  },
  {
    id: 2,
    title: 'PROJECT TWO',
    description: 'Descripción del proyecto.',
    stack: ['React', 'Node.js'],
    image: null,
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 3,
    title: 'PROJECT THREE',
    description: 'Descripción del proyecto.',
    stack: ['JavaScript', 'Three.js'],
    image: null,
    demo: '#',
    github: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'PROJECT FOUR',
    description: 'Descripción del proyecto.',
    stack: ['React', 'Tailwind CSS'],
    image: null,
    demo: '#',
    github: '#',
    featured: false,
  },
];
