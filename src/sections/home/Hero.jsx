import { Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDownRight } from 'react-icons/fi';
import Button from '../../components/ui/Button';
import { brand, images } from '../../data/site';
import { useIsTouch } from '../../hooks/useMediaQuery';

const HeroScene = lazy(() => import('../../components/three/HeroScene'));

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.6 } },
};
const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const isTouch = useIsTouch();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 lg:pt-0 lg:pb-0">
      {/* Background image with slow zoom */}
      <motion.div
        initial={{ scale: 1.2 }}
        animate={{ scale: 1 }}
        transition={{ duration: 6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img
          src={images.hero}
          alt="SVS Grand luxury hotel building"
          fetchpriority="high"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Overlays: dark + gradient */}
      <div className="absolute inset-0 bg-ink/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />

      {/* Content */}
      <div className="container-luxe relative z-10 grid items-center gap-12 lg:grid-cols-2">
        {/* Left copy */}
        <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-xl">
          <motion.div variants={item} className="flex items-center gap-3">
            <span className="h-px w-10 bg-gold" />
            <span className="eyebrow">Five-Star Luxury Hotel</span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-serif text-6xl leading-[0.95] text-white balance sm:text-7xl lg:text-8xl"
          >
            SVS <span className="text-gradient-gold animate-shimmer">GRAND</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-4 font-serif text-2xl italic text-gold/90 sm:text-3xl"
          >
            {brand.tagline}
          </motion.p>

          <motion.p
            variants={item}
            className="mt-6 max-w-md text-base leading-relaxed text-mist/85 sm:text-lg"
          >
            Experience premium hospitality with elegant interiors, modern comfort, exceptional
            service, and unforgettable stays.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <Button to="/facilities" variant="gold">
              Explore Hotel
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </motion.div>
        </motion.div>

        {/* Right: 3D orb in glass circle */}
        <div className="relative hidden items-center justify-center lg:flex">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-square w-full max-w-[460px]"
          >
            {/* glow rings */}
            <div className="absolute inset-0 rounded-full bg-blue/10 blur-3xl animate-pulseGlow" />
            <div className="absolute inset-6 rounded-full border border-white/10" />
            <div className="absolute inset-0 rounded-full border border-gold/20" />

            <div className="glass-strong absolute inset-4 overflow-hidden rounded-full shadow-glow">
              {!isTouch && (
                <Suspense fallback={<div className="h-full w-full" />}>
                  <HeroScene />
                </Suspense>
              )}
              {/* floating logo badge */}
              <motion.img
                src={brand.logo}
                alt=""
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 opacity-90 mix-blend-screen"
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-luxe text-mist/60">Scroll</span>
        <span className="flex h-10 w-6 justify-center rounded-full border border-white/20 p-1">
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
