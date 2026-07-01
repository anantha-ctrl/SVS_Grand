import { motion } from 'framer-motion';
import Reveal from '../../components/ui/Reveal';
import Button from '../../components/ui/Button';
import { images } from '../../data/site';

export default function CTA() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-luxe">
          <motion.img
            src={images.ambience}
            alt=""
            aria-hidden
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink to-transparent" />

          <div className="relative px-8 py-20 text-center sm:px-16 lg:py-28">
            <Reveal variant="fade">
              <span className="eyebrow">Your Stay Awaits</span>
            </Reveal>
            <Reveal variant="up" delay={0.1}>
              <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight text-white balance sm:text-5xl lg:text-6xl">
                Reserve an Unforgettable Experience
              </h2>
            </Reveal>
            <Reveal variant="up" delay={0.2}>
              <p className="mx-auto mt-6 max-w-xl text-mist/80">
                Let us craft a stay tailored to you — from the moment you arrive to your fondest
                farewell.
              </p>
            </Reveal>
            <Reveal variant="up" delay={0.3}>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Button to="/contact" variant="gold">
                  Book Your Stay
                </Button>
                <Button to="/gallery" variant="outline">
                  View Gallery
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
