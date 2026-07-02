import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import LazyImage from './LazyImage';

// A full-bleed cinematic "chapter": edge-to-edge photo with a slow
// parallax rise + a consistent blue/dark cinematic grade, and content
// positioned over it. Palette-locked (royal blue + gold + white).
export default function Chapter({
  image,
  alt = '',
  children,
  height = 'min-h-screen',
  align = 'center',
  overlay = 'default',
  priority = false,
  className = '',
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1.02]);

  const alignMap = {
    center: 'items-center justify-center text-center',
    left: 'items-center justify-start text-left',
    bottom: 'items-end justify-center pb-24 text-center',
    'bottom-left': 'items-end justify-start pb-20 text-left',
  };

  return (
    <section
      ref={ref}
      data-theme="dark"
      className={`relative flex w-full overflow-hidden ${height} ${alignMap[align]} ${className}`}
    >
      {/* parallax background */}
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        {priority ? (
          <img src={image} alt={alt} fetchpriority="high" className="h-full w-full object-cover" />
        ) : (
          <LazyImage src={image} alt={alt} className="h-full w-full" />
        )}
      </motion.div>

      {/* cinematic blue/dark grade */}
      <div className="absolute inset-0 bg-ink/55" />
      {overlay === 'default' && (
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/70" />
      )}
      {overlay === 'left' && (
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/60 to-transparent" />
      )}
      {/* subtle royal-blue tint + vignette to keep grade on-palette */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-deep/20 via-transparent to-blue-deep/25 mix-blend-soft-light" />
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 200px 70px rgba(6,13,26,0.9)' }} />

      <div className="container-luxe relative z-10 flex flex-col">{children}</div>
    </section>
  );
}
