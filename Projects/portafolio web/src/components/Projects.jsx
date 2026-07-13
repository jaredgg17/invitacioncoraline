// Projects.jsx
// Sección (01) PROJECTS estilo editorial:
//   - Header numerado con (01) en círculo.
//   - Proyecto `featured` full-width con parallax y overlay.
//   - Grid de proyectos (3 col desktop / 2 tablet / 1 mobile) con divisores y
//     reveal escalonado al entrar al viewport.
// Los datos se leen de `projects.js`.

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import { useParallax } from '../hooks/useParallax';
import ProjectCard from './ProjectCard';

gsap.registerPlugin(ScrollTrigger);

// Header de sección reutilizable: número en círculo + título en Bebas Neue.
function SectionHeader({ num, title }) {
  return (
    <div className="flex items-center gap-4 px-6 md:px-8 py-6 border-b border-border">
      <span
        style={{
          border: '1px solid #cccccc',
          borderRadius: '50%',
          width: 32,
          height: 32,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 12,
          color: '#999',
          fontFamily: 'Inter',
          flexShrink: 0,
        }}
      >
        {num}
      </span>
      <h2 style={{ fontFamily: 'Bebas Neue', fontSize: 28, letterSpacing: '0.1em', color: '#0a0a0a' }}>
        {title}
      </h2>
    </div>
  );
}

// Imagen full-width del proyecto destacado, con parallax y overlay de info.
function FeaturedProject({ project }) {
  const { wrapperRef, imageRef } = useParallax({ intensity: 12, scrub: 1.5 });

  return (
    <div
      ref={wrapperRef}
      className="relative overflow-hidden cursor-pointer"
      style={{ height: '60vh', borderBottom: '1px solid #e5e5e5' }}
      onClick={() =>
        project.demo &&
        project.demo !== '#' &&
        window.open(project.demo, '_blank', 'noopener,noreferrer')
      }
    >
      <div ref={imageRef} className="w-full h-full">
        {project.image ? (
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #f0f0f0, #fafafa)' }}
          >
            <span
              style={{ color: '#bbbbbb', fontSize: 13, letterSpacing: '0.1em', fontFamily: 'Inter' }}
            >
              FEATURED · {project.title}
            </span>
          </div>
        )}
      </div>

      {/* Overlay info (esquina inferior izquierda) */}
      <div
        className="absolute bottom-0 left-0 p-6 md:p-8"
        style={{ background: 'linear-gradient(0deg, rgba(255,255,255,0.88), transparent)', width: '100%' }}
      >
        <p
          className="font-body mb-2"
          style={{ fontSize: 10, letterSpacing: '0.12em', color: '#666' }}
        >
          FEATURED WORK
        </p>
        <h3 className="font-display" style={{ fontSize: 'clamp(32px, 5vw, 64px)', lineHeight: 1, color: '#0a0a0a' }}>
          {project.title}
        </h3>
        <div className="flex gap-3 flex-wrap mt-2">
          {project.stack.map((s) => (
            <span key={s} style={{ fontSize: 11, color: '#666', letterSpacing: '0.05em' }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const gridRef = useRef(null);

  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  // Reveal escalonado de las celdas del grid al entrar al viewport.
  useEffect(() => {
    if (!gridRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.08,
          scrollTrigger: { trigger: gridRef.current, start: 'top 85%' },
        },
      );
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <div>
      <SectionHeader num="01" title="PROJECTS" />

      {featured && <FeaturedProject project={featured} />}

      <div
        ref={gridRef}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        style={{ borderLeft: '1px solid #e5e5e5' }}
      >
        {rest.map((project) => (
          <div key={project.id} style={{ borderRight: '1px solid #e5e5e5', borderBottom: '1px solid #e5e5e5' }}>
            <ProjectCard
              title={project.title}
              stack={project.stack}
              image={project.image}
              demo={project.demo}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
