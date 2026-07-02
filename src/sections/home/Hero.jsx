import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import Moment from '../../components/ui/Moment';
import { brand } from '../../data/site';
import { useImages } from '../../lib/content';

export default function Hero() {
  const images = useImages();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section data-theme="dark" ref={ref} className="relative flex h-[100svh] min-h-[600px] w-full items-center justify-center overflow-hidden">
      {/* Building photo (client requirement) with slow zoom + parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 will-change-transform">
        <motion.img
          src={images.hero}
          alt="SVS Grand — the landmark building"
          fetchpriority="high"
          initial={{ scale: 1.18 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* cinematic royal-blue/dark grade + vignette */}
      <div className="absolute inset-0 bg-ink/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-deep/25 via-transparent to-blue-deep/30 mix-blend-soft-light" />
      <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 220px 80px rgba(6,13,26,0.92)' }} />

      {/* Content */}
      <motion.div style={{ opacity: fade }} className="container-luxe relative z-10 flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="eyebrow"
        >
          Luxury Hotel · Dindigul
        </motion.p>

        {/* Logo emblem — gentle float + soft blue glow */}
        <motion.img
          src={brand.logo}
          alt={brand.name}
          initial={{ opacity: 0, scale: 0.85, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 h-28 w-28 animate-float drop-shadow-[0_0_45px_rgba(29,80,181,0.6)] sm:h-36 sm:w-36"
        />

        {/* Signature moment headline */}
        <Moment
          as="h1"
          align="center"
          lines={['Feel the', 'Luxury']}
          className="mt-8 text-6xl sm:text-7xl lg:text-[7.5rem]"
          delay={0.6}
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="mt-5 max-w-md text-sm leading-relaxed text-mist/80 sm:text-base"
        >
          An address of quiet grandeur — elegant rooms, warm hospitality, and moments made to
          remember.
        </motion.p>

        {/* Understated text-link CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="mt-9"
        >
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-luxe text-white"
          >
            <span className="relative">
              Enquire Now
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
            </span>
            <FiArrowRight className="text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-luxe text-mist/55">Scroll</span>
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/25 p-1">
          <motion.span
            className="h-2 w-1 rounded-full bg-gold"
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.div>
    </section>
  );
}
