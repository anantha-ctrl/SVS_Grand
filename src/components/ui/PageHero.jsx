import { motion } from 'framer-motion';
import LazyImage from './LazyImage';

// Cinematic banner for inner pages with parallax-ish zoom + breadcrumb.
export default function PageHero({ image, eyebrow, title, subtitle }) {
  return (
    <section className="relative flex h-[62vh] min-h-[440px] items-center justify-center overflow-hidden">
      <motion.div
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <LazyImage src={image} alt={title} className="h-full w-full" />
      </motion.div>

      {/* overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/50 to-ink" />
      <div className="absolute inset-0 bg-ink/40" />

      <div className="container-luxe relative z-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="eyebrow"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 font-serif text-5xl leading-none text-white balance sm:text-6xl lg:text-7xl"
        >
          {title}
        </motion.h1>
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mx-auto mt-6 block h-px w-24 bg-gold-line"
        />
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mx-auto mt-6 max-w-2xl text-base text-mist/80 sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
