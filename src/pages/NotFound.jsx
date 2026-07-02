import { motion } from 'framer-motion';
import PageTransition from '../components/ui/PageTransition';
import Button from '../components/ui/Button';
import { brand } from '../data/site';

export default function NotFound() {
  return (
    <PageTransition>
      <section data-theme="dark" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center">
        <div className="pointer-events-none absolute h-[50vmax] w-[50vmax] rounded-full bg-blue/10 blur-[130px]" />

        <div className="relative">
          <motion.img
            src={brand.logo}
            alt=""
            aria-hidden
            className="mx-auto h-24 w-24 opacity-80"
            animate={{ y: [-8, 8, -8], rotate: [0, 6, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          />

          <motion.h1
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 font-serif text-[28vw] leading-none text-gradient-gold sm:text-[16rem]"
          >
            404
          </motion.h1>

          <p className="eyebrow">Page Not Found</p>
          <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl">
            This suite seems to be unavailable
          </h2>
          <p className="mx-auto mt-4 max-w-md text-mist/70">
            The page you’re looking for has checked out. Let us guide you back to comfort.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="gold">Return Home</Button>
            <Button to="/contact" variant="outline">Contact Us</Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
