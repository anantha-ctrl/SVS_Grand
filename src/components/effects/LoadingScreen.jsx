import { motion } from 'framer-motion';
import { brand } from '../../data/site';

export default function LoadingScreen() {
  return (
    <motion.div
      data-theme="dark"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
      aria-label="Loading SVS Grand"
    >
      {/* ambient glow */}
      <div className="pointer-events-none absolute h-[40vmax] w-[40vmax] rounded-full bg-blue/20 blur-[120px]" />

      <motion.div
        className="relative"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.img
          src={brand.logo}
          alt={brand.name}
          className="h-28 w-28 drop-shadow-[0_0_25px_rgba(212,175,55,0.5)] sm:h-36 sm:w-36"
          animate={{ scale: [1, 1.06, 1], filter: ['brightness(1)', 'brightness(1.25)', 'brightness(1)'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      <motion.div
        className="mt-8 overflow-hidden"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        <p className="font-serif text-2xl tracking-wide2 text-white">{brand.name}</p>
      </motion.div>

      {/* progress line */}
      <motion.div
        className="mt-6 h-px w-40 overflow-hidden bg-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        <motion.div
          className="h-full bg-gold-line"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </motion.div>
  );
}
