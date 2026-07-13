// About.jsx
// Sección (02) ABOUT en dos columnas: foto (portrait 4/5) a la izquierda y bio
// a la derecha. Las columnas entran desde lados opuestos al llegar al viewport.
// El texto y skills se leen de `profile.about`.

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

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

export default function About() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: leftRef.current, start: 'top 85%' },
        },
      );
      gsap.fromTo(
        rightRef.current,
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: rightRef.current, start: 'top 85%' },
        },
      );
    });
    return () => ctx.revert();
  }, []);

  const { role, about } = profile;

  return (
    <div>
      <SectionHeader num="02" title="ABOUT" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 px-6 md:px-8 py-12">
        {/* Foto (portrait) */}
        <div ref={leftRef}>
          <div
            className="overflow-hidden"
            style={{ aspectRatio: '4 / 5', background: 'linear-gradient(135deg, #f0f0f0, #fafafa)' }}
          >
            <div className="w-full h-full flex items-center justify-center">
              <span style={{ color: '#bbbbbb', fontSize: 11, letterSpacing: '0.1em', fontFamily: 'Inter' }}>
                [ FOTO DE PERFIL ]
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div ref={rightRef} className="flex flex-col justify-center">
          <p className="font-body" style={{ fontSize: 12, letterSpacing: '0.15em', color: '#666', marginBottom: 8 }}>
            {role}
          </p>
          <div style={{ height: 1, background: '#e5e5e5', marginBottom: 24 }} />

          {about.paragraphs.map((p, i) => (
            <p
              key={i}
              className="font-body"
              style={{ fontSize: 15, lineHeight: 1.7, color: '#444', marginBottom: 16, maxWidth: '46ch' }}
            >
              {p}
            </p>
          ))}

          <div className="mt-4">
            <p className="font-body" style={{ fontSize: 10, letterSpacing: '0.12em', color: '#999', marginBottom: 10 }}>
              SKILLS
            </p>
            <div className="flex flex-wrap gap-x-3 gap-y-2">
              {about.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-body"
                  style={{ fontSize: 12, color: '#333', letterSpacing: '0.04em' }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
