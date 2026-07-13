// Footer.jsx
// Footer minimalista de una línea: nombre © año a la izquierda, links sociales
// a la derecha. En mobile se apila y centra. Datos de `profile`.

import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();
  const { firstName, lastName, social } = profile;

  return (
    <footer
      className="flex flex-col md:flex-row items-center justify-between gap-3 px-6 md:px-10 py-6 text-center md:text-left"
      style={{ borderTop: '1px solid #e5e5e5' }}
    >
      <span className="font-body" style={{ fontSize: 11, color: '#999', letterSpacing: '0.08em' }}>
        {firstName} {lastName} © {year}
      </span>

      <div className="flex gap-5">
        <a
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[#999] hover:text-black transition-colors duration-150"
          style={{ fontSize: 11, letterSpacing: '0.08em' }}
        >
          GITHUB
        </a>
        <a
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="font-body text-[#999] hover:text-black transition-colors duration-150"
          style={{ fontSize: 11, letterSpacing: '0.08em' }}
        >
          LINKEDIN
        </a>
      </div>
    </footer>
  );
}
