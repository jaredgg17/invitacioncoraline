// Navbar.jsx
// Barra de navegación fija estilo editorial (referencia: infiniteyay.com).
// - Franja blanca sólida SIEMPRE, con línea inferior que la separa del contenido
//   (así la imagen del hero no choca con el texto del navbar).
// - Logo "JG" dentro de un pill con borde.
// - Centro: links numerados distribuidos (01 PROJECTS · 02 ABOUT · 03 CONTACT).
// - Derecha: botón CONTACT como pill negro con punto pulsante en color acento.
// - Mobile: hamburger -> overlay fullscreen con los links en vertical.
// Sin props: la navegación se lee de `profile.nav`.

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data/profile';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Detecta scroll > 80px para añadir una sombra sutil al fondo (ya blanco).
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    handler();
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Bloquea el scroll del body cuando el overlay mobile está abierto.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className="fixed top-0 left-0 w-full z-50 transition-shadow duration-300"
        style={{
          background: '#ffffff',
          borderBottom: '1px solid #e5e5e5',
          boxShadow: scrolled ? '0 1px 12px rgba(0,0,0,0.05)' : 'none',
        }}
      >
        <nav className="flex items-center justify-between gap-4 px-4 md:px-6 h-16">
          {/* Logo dentro de un pill con borde */}
          <a
            href="#hero"
            className="font-display no-underline flex items-center"
            style={{
              fontSize: 20,
              letterSpacing: '0.06em',
              color: '#0a0a0a',
              border: '1px solid #0a0a0a',
              borderRadius: 999,
              padding: '6px 18px',
              lineHeight: 1,
            }}
          >
            JG
          </a>

          {/* Links numerados (centro) distribuidos — solo desktop */}
          <ul className="hidden md:flex flex-1 items-center justify-evenly list-none">
            {profile.nav.map((item) => (
              <li key={item.num}>
                <a
                  href={item.href}
                  className="font-body text-[#0a0a0a] hover:text-[#999] transition-colors duration-150"
                  style={{ fontSize: 13, letterSpacing: '0.14em' }}
                >
                  {item.num} {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Botón CONTACT (derecha) — pill negro con punto pulsante */}
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 group"
            style={{
              background: '#0a0a0a',
              padding: '9px 18px',
              borderRadius: 999,
              transition: 'opacity 150ms',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
          >
            <span
              className="pulse-dot"
              style={{ width: 8, height: 8, borderRadius: '50%', background: '#e8ff00' }}
            />
            <span
              className="font-body"
              style={{ fontSize: 12, letterSpacing: '0.12em', color: '#ffffff' }}
            >
              CONTACT
            </span>
          </a>

          {/* Hamburger — solo mobile */}
          <button
            className="md:hidden text-black"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Overlay fullscreen mobile */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[60] flex flex-col md:hidden"
          style={{ background: '#ffffff' }}
        >
          <div className="flex items-center justify-between px-6 h-16" style={{ borderBottom: '1px solid #e5e5e5' }}>
            <span
              className="font-display"
              style={{
                fontSize: 20,
                color: '#0a0a0a',
                border: '1px solid #0a0a0a',
                borderRadius: 999,
                padding: '6px 18px',
                lineHeight: 1,
                letterSpacing: '0.06em',
              }}
            >
              JG
            </span>
            <button
              className="text-black"
              aria-label="Cerrar menú"
              onClick={() => setMenuOpen(false)}
            >
              <X size={28} />
            </button>
          </div>

          <ul className="flex flex-col gap-6 px-6 mt-12 list-none">
            {profile.nav.map((item) => (
              <li key={item.num}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display"
                  style={{ fontSize: 48, letterSpacing: '0.02em', lineHeight: 1, color: '#0a0a0a' }}
                >
                  <span className="font-body align-middle mr-3" style={{ fontSize: 14, color: '#999' }}>
                    {item.num}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
