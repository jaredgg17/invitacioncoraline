// ProjectCard.jsx
// Celda de proyecto estilo editorial: imagen grande (aspect 4/5) con zoom sutil
// al hover, título en mayúsculas debajo y stack de tecnologías. Sin sombras ni
// bordes redondeados. Al hacer click abre el demo en una nueva pestaña.
//
// Props:
//   title  (string)   — nombre del proyecto
//   stack  (string[]) — tecnologías a mostrar como labels
//   image  (string|null) — ruta de la imagen, o null para placeholder
//   demo   (string)   — URL del demo (se abre al hacer click)

// Placeholder mostrado cuando `image` es null.
function PlaceholderImage({ label }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #f0f0f0, #fafafa)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <span
        style={{
          color: '#c2c2c2',
          fontSize: 11,
          fontFamily: 'Inter',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </span>
    </div>
  );
}

export default function ProjectCard({ title, stack = [], image = null, demo = '#' }) {
  const open = () => {
    if (demo && demo !== '#') window.open(demo, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="group cursor-pointer" onClick={open}>
      {/* Imagen */}
      <div className="overflow-hidden" style={{ aspectRatio: '4 / 5' }}>
        {image ? (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <PlaceholderImage label={title} />
        )}
      </div>

      {/* Info debajo */}
      <div className="p-4">
        <p
          style={{
            fontFamily: 'Inter',
            fontSize: 11,
            letterSpacing: '0.1em',
            color: '#666',
            textTransform: 'uppercase',
            marginBottom: 4,
          }}
          className="group-hover:text-black transition-colors duration-150"
        >
          {title}
        </p>
        <div className="flex gap-2 flex-wrap">
          {stack.map((s) => (
            <span key={s} style={{ fontSize: 10, color: '#aaaaaa', letterSpacing: '0.05em' }}>
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
