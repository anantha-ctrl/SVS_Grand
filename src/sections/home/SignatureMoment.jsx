import { motion } from 'framer-motion';
import Chapter from '../../components/ui/Chapter';
import { useImages } from '../../lib/content';

// One striking image + a single script line, left to breathe.
export default function SignatureMoment() {
  const images = useImages();
  return (
    <Chapter image={images.heroNight} alt="SVS Grand at night" height="min-h-[85vh]" align="center">
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        className="font-script text-6xl text-gold sm:text-7xl lg:text-8xl"
      >
        Feel the Luxury
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4, duration: 1 }}
        className="mx-auto mt-6 max-w-xl text-sm uppercase tracking-luxe text-mist/70"
      >
        Day or night, an experience worth returning to
      </motion.p>
    </Chapter>
  );
}
