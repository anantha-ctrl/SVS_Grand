import Reveal from './Reveal';

// Consistent luxury section header: eyebrow + serif title + optional intro.
export default function SectionTitle({
  eyebrow,
  title,
  intro,
  align = 'center',
  light = false,
  className = '',
}) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  return (
    <div className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <Reveal variant="fade">
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      )}
      <Reveal variant="up" delay={0.05}>
        <h2
          className={`mt-4 max-w-3xl font-serif text-4xl leading-[1.08] balance sm:text-5xl lg:text-6xl ${
            light ? 'text-white' : 'text-white'
          }`}
        >
          {title}
        </h2>
      </Reveal>
      <Reveal variant="fade" delay={0.15}>
        <span
          className={`mt-6 block h-px w-24 bg-gold-line ${align === 'center' ? 'mx-auto' : ''}`}
        />
      </Reveal>
      {intro && (
        <Reveal variant="up" delay={0.2}>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist/80 sm:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
