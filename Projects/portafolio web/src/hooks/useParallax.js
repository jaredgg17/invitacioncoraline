// useParallax.js
// Hook reutilizable para efecto parallax con GSAP ScrollTrigger.
// La imagen se hace ligeramente más alta que su wrapper y se desplaza más
// despacio que el scroll, creando sensación de profundidad.
//
// Uso:
//   const { wrapperRef, imageRef } = useParallax({ intensity: 12, scrub: 1 });
//   <div ref={wrapperRef} className="overflow-hidden h-full">
//     <div ref={imageRef}><img ... className="w-full h-full object-cover" /></div>
//   </div>
//
// Opciones:
//   intensity → porcentaje de desplazamiento (mayor = más movimiento)
//   scrub     → suavidad del parallax (1 = con inercia)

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

    // La imagen es más alta que el wrapper para tener margen de movimiento.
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
