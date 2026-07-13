// Contact.jsx
// Sección (03) CONTACT minimalista: titular enorme "LET'S WORK TOGETHER",
// email clickeable, links sociales y un formulario simple (Formspree).
// Hace fade-in al entrar al viewport. Datos de `profile`.

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

// Botón con icono que copia un valor al portapapeles al hacer click.
// Muestra un tooltip "¡Copiado!" temporal como feedback.
function CopyIconButton({ label, value, icon, href }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback para navegadores/contextos sin Clipboard API.
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copiar ${label}`}
        title={`Copiar ${label}`}
        className="transition-all duration-150"
        style={{
          position: 'relative',
          width: 52,
          height: 52,
          borderRadius: '50%',
          border: '1px solid #e5e5e5',
          background: '#f5f5f5',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          color: '#0a0a0a',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#0a0a0a';
          e.currentTarget.style.color = '#e8ff00';
          e.currentTarget.style.borderColor = '#0a0a0a';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#f5f5f5';
          e.currentTarget.style.color = '#0a0a0a';
          e.currentTarget.style.borderColor = '#e5e5e5';
        }}
      >
        {icon}
        {copied && (
          <span
            className="font-body"
            style={{
              position: 'absolute',
              bottom: 'calc(100% + 8px)',
              left: '50%',
              transform: 'translateX(-50%)',
              background: '#0a0a0a',
              color: '#e8ff00',
              fontSize: 11,
              letterSpacing: '0.06em',
              padding: '4px 10px',
              borderRadius: 4,
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            ¡Copiado!
          </span>
        )}
      </button>

      <div className="flex flex-col leading-tight">
        <span className="font-body" style={{ fontSize: 11, letterSpacing: '0.1em', color: '#999' }}>
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="font-body text-left transition-colors duration-150"
          style={{ fontSize: 15, color: '#0a0a0a', cursor: 'pointer', background: 'none', padding: 0 }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#666')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#0a0a0a')}
        >
          {value}
        </button>
      </div>

      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[#999] hover:text-black transition-colors duration-150"
          style={{ fontSize: 12, letterSpacing: '0.08em' }}
        >
          →
        </a>
      )}
    </div>
  );
}

const MailIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </svg>
);

const PhoneIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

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

// Estilo compartido de los inputs del formulario.
const inputStyle = {
  background: '#f5f5f5',
  border: '1px solid #e5e5e5',
  borderRadius: 4,
  color: '#0a0a0a',
  padding: '12px 14px',
  fontSize: 14,
  fontFamily: 'Inter',
  outline: 'none',
  width: '100%',
};

export default function Contact() {
  const rootRef = useRef(null);
  const [focused, setFocused] = useState(null);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        rootRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: rootRef.current, start: 'top 85%' },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  const { email, phone, phoneDigits, social, formspreeId } = profile;
  // Endpoint de Formspree. Reemplaza YOUR_FORM_ID en profile.js por tu id real.
  const formAction = `https://formspree.io/f/${formspreeId}`;

  const borderFor = (name) => (focused === name ? '1px solid #0a0a0a' : '1px solid #e5e5e5');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(formAction, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div>
      <SectionHeader num="03" title="CONTACT" />

      <div ref={rootRef} className="px-6 md:px-8 py-16 md:py-24">
        <h3
          className="font-display"
          style={{ fontSize: 'clamp(64px, 8vw, 120px)', lineHeight: 0.9, color: '#0a0a0a' }}
        >
          LET&apos;S WORK
          <br />
          TOGETHER
        </h3>

        {/* Contacto: iconos que copian al portapapeles */}
        <div className="mt-10 flex flex-col gap-5">
          <CopyIconButton label="EMAIL" value={email} icon={MailIcon} />
          {phone && (
            <CopyIconButton
              label="TELÉFONO"
              value={phone}
              icon={PhoneIcon}
              href={phoneDigits ? `https://wa.me/${phoneDigits}` : undefined}
            />
          )}

          <div className="flex gap-6 mt-2">
            <a
              href={social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[#666] hover:text-black transition-colors duration-150"
              style={{ fontSize: 13, letterSpacing: '0.1em' }}
            >
              GITHUB →
            </a>
            <a
              href={social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-[#666] hover:text-black transition-colors duration-150"
              style={{ fontSize: 13, letterSpacing: '0.1em' }}
            >
              LINKEDIN →
            </a>
          </div>
        </div>

        {/* Formulario simple (Formspree) */}
        <form onSubmit={handleSubmit} className="mt-14 max-w-xl flex flex-col gap-4">
          <input
            type="text"
            name="name"
            placeholder="Nombre"
            required
            style={{ ...inputStyle, border: borderFor('name') }}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            style={{ ...inputStyle, border: borderFor('email') }}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
          />
          <textarea
            name="message"
            placeholder="Mensaje"
            rows={5}
            required
            style={{ ...inputStyle, border: borderFor('message'), resize: 'vertical' }}
            onFocus={() => setFocused('message')}
            onBlur={() => setFocused(null)}
          />
          <button
            type="submit"
            disabled={status === 'sending'}
            className="font-display self-start transition-all duration-150"
            style={{
              background: '#e8ff00',
              color: '#0a0a0a',
              padding: '12px 32px',
              borderRadius: 4,
              fontSize: 18,
              letterSpacing: '0.1em',
              cursor: status === 'sending' ? 'wait' : 'pointer',
              opacity: status === 'sending' ? 0.6 : 1,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.filter = 'brightness(0.9)')}
            onMouseLeave={(e) => (e.currentTarget.style.filter = 'brightness(1)')}
          >
            {status === 'sending' ? 'ENVIANDO…' : 'SEND'}
          </button>

          {status === 'success' && (
            <p className="font-body" style={{ fontSize: 14, color: '#0a0a0a' }}>
              ✓ ¡Mensaje enviado! Te responderé pronto.
            </p>
          )}
          {status === 'error' && (
            <p className="font-body" style={{ fontSize: 14, color: '#c0392b' }}>
              Hubo un error al enviar. Escríbeme directo a {email}.
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
