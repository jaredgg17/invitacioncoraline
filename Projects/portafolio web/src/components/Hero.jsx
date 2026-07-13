// Hero.jsx
// Sección principal en split 50/50:
//   - Izquierda: imagen (o placeholder) con efecto parallax al hacer scroll.
//   - Derecha: nombre masivo + subtítulo arriba, y 3 columnas de links abajo.
// Animaciones de entrada al montar (no en scroll):
//   nombre con clip-path reveal, subtítulo y links con fade-in escalonado.
// En mobile pasa a una sola columna (imagen arriba, contenido abajo).
// Sin props: el contenido se lee de `profile`.

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useParallax } from '../hooks/useParallax';
import { profile } from '../data/profile';

// Placeholder mostrado cuando no hay imagen real del hero.
function HeroPlaceholder() {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #f2f2f2 0%, #ffffff 100%)' }}
    >
      <span
        className="font-body"
        style={{ color: '#bbbbbb', fontSize: 13, letterSpacing: '0.1em' }}
      >
        [ FOTO / SCREENSHOT ]
      </span>
    </div>
  );
}

// Una de las 3 sub-columnas de links rápidos del fondo del hero.
function HeroLinkColumn({ label, items }) {
  return (
    <div className="flex-1 min-w-0">
      <p
        className="font-body mb-3"
        style={{ fontSize: 10, letterSpacing: '0.12em', color: '#aaaaaa' }}
      >
        {label}
      </p>
      <ul className="list-none flex flex-col gap-1.5">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="font-body text-[#666] hover:text-black transition-colors duration-150"
              style={{ fontSize: 12 }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// URL de imagen real del hero (null = placeholder). Edítalo aquí si la tienes.
const HERO_IMAGE = '/trainindaylogo.png'; // archivos en public/ se referencian con '/'

export default function Hero() {
  const { wrapperRef, imageRef } = useParallax({ intensity: 12, scrub: 1 });
  const nameRef = useRef(null);
  const subtitleRef = useRef(null);
  const linksRef = useRef(null);
  // Separación dinámica entre el nombre y el subtítulo (px).
  const [subtitleMargin, setSubtitleMargin] = useState(48);

  // Ajusta el margen del subtítulo según la altura REAL (ya estirada con scaleY)
  // del nombre, para que nunca lo encime sin importar el tamaño o scaleY elegido.
  useEffect(() => {
    const adjust = () => {
      const h1 = nameRef.current;
      if (!h1) return;
      // getBoundingClientRect incluye el transform; offsetHeight es la caja sin escalar.
      const overflow = Math.max(0, h1.getBoundingClientRect().height - h1.offsetHeight);
      setSubtitleMargin(Math.round(overflow) + 24); // +24px de aire base
    };
    adjust();
    window.addEventListener('resize', adjust);
    // Re-mide cuando termina de cargar la fuente Anton (cambia la altura).
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(adjust);
    return () => window.removeEventListener('resize', adjust);
  }, []);

  // Animaciones de entrada al montar.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        nameRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power4.out' },
      );
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.5 },
      );
      gsap.fromTo(
        linksRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: 'power2.out', delay: 0.9 },
      );
    });
    return () => ctx.revert();
  }, []);

  const { firstName, lastName, role, heroLinks } = profile;

  return (
    <div
      className="grid grid-cols-1 md:grid-cols-[2fr_3fr]"
      style={{ paddingTop: '4rem', borderBottom: '1px solid #e5e5e5' }}
    >
      {/* Columna izquierda — imagen con parallax */}
      <div
        ref={wrapperRef}
        className="overflow-hidden h-[40vh] md:h-[calc(100vh-4rem)]"
        style={{ borderRight: '1px solid #e5e5e5' }}
      >
        <div ref={imageRef} className="w-full">
          {HERO_IMAGE ? (
            <img src={HERO_IMAGE} alt="Jared Galeana" className="w-full h-full object-cover" />
          ) : (
            <HeroPlaceholder />
          )}
        </div>
      </div>

      {/* Columna derecha — contenido */}
      <div className="flex flex-col justify-between p-6 md:p-10 min-h-[60vh] md:min-h-0 md:h-[calc(100vh-4rem)]">
        {/* Bloque superior: nombre + subtítulo */}
        <div className="pt-4 md:pt-8">
          <h1
            ref={nameRef}
            style={{
              fontFamily: 'Anton, sans-serif',
              fontSize: 'clamp(64px, 8vw, 140px)',
              lineHeight: 0.85,
              letterSpacing: '-0.015em',
              color: '#0a0a0a',
              textTransform: 'uppercase',
              transform: 'scaleY(2.15)',
              transformOrigin: 'left top',
            }}
          >
            {firstName} {lastName}
          </h1>
          <p
            ref={subtitleRef}
            style={{
              fontFamily: '"PT Serif", serif',
              fontSize: 'clamp(15px, 1.5vw, 22px)',
              letterSpacing: '0.02em',
              color: '#1a1a1a',
              textTransform: 'uppercase',
              marginTop: subtitleMargin,
              maxWidth: '20ch',
              lineHeight: 1.15,
            }}
          >
            {role}
          </p>
        </div>

        {/* Bloque inferior: 3 columnas de links rápidos */}
        <div
          ref={linksRef}
          className="flex flex-row gap-6 md:gap-8 pt-6 mt-8"
          style={{ borderTop: '1px solid #e5e5e5' }}
        >
          <HeroLinkColumn label="PROJECTS" items={heroLinks.projects} />
          <HeroLinkColumn label="STACK" items={heroLinks.stack} />
          <HeroLinkColumn label="SOCIAL" items={heroLinks.social} />
        </div>
      </div>
    </div>
  );
}
