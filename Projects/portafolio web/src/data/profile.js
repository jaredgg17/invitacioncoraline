// profile.js
// Datos personales y de contacto editables en un solo lugar.
// Cambia aquí el nombre, email, links sociales, navegación y texto del about.

export const profile = {
  firstName: 'JARED',
  lastName: 'GALEANA',
  role: 'SOFTWARE ENGINEERING STUDENT',
  email: 'jaredgaleana17@gmail.com',
  // Tu teléfono. Formato para mostrar/copiar y versión solo-dígitos para WhatsApp.
  phone: '+52 921 291 5388', // <-- REEMPLAZA por tu número real
  phoneDigits: '529212915388', // <-- mismo número solo con dígitos (para wa.me)

  // Links sociales (reemplazar '#' por las URLs reales)
  social: {
    github: '#',
    linkedin: '#',
  },

  // Navegación numerada del navbar
  nav: [
    { num: '01', label: 'PROJECTS', href: '#projects' },
    { num: '02', label: 'ABOUT', href: '#about' },
    { num: '03', label: 'CONTACT', href: '#contact' },
  ],

  // Columnas de "links rápidos" al fondo del hero
  heroLinks: {
    projects: [
      { label: 'Project 1', href: '#projects' },
      { label: 'Project 2', href: '#projects' },
      { label: 'Project 3', href: '#projects' },
    ],
    stack: [
      { label: 'React', href: '#about' },
      { label: 'JavaScript', href: '#about' },
      { label: 'Three.js', href: '#about' },
    ],
    social: [
      { label: 'GitHub', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'Email', href: 'mailto:jared1709.xd@gmail.com' },
    ],
  },

  // Texto de la sección About
  about: {
    paragraphs: [
      'Soy Jared Galeana, estudiante de Ingeniería en Desarrollo y Gestión de Software.',
      'Me especializo en desarrollo web frontend — interfaces modernas con React y JavaScript. Apasionado por el buen diseño y la interacción.',
      'Actualmente buscando oportunidades para trabajar en proyectos reales y seguir creciendo.',
    ],
    skills: ['React', 'JavaScript', 'Tailwind CSS', 'Three.js', 'Node.js', 'Git', 'Android Studio'],
  },

  // Formspree: reemplaza YOUR_FORM_ID por tu id real (https://formspree.io)
  formspreeId: 'mwvgkyyr',
};
