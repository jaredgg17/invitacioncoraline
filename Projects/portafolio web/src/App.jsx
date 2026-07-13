// App.jsx
// Estructura raíz del portafolio (SPA con scroll vertical).
// Ensambla todas las secciones en orden y aplica el fondo dark global.

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div style={{ background: '#ffffff', color: '#0a0a0a', minHeight: '100vh' }}>
      <Navbar />
      <main>
        <section id="hero">
          <Hero />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
