import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMaximize2 } from 'react-icons/fi';
import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import LazyImage from '../components/ui/LazyImage';
import Lightbox from '../components/ui/Lightbox';
import { gallery, galleryFilters, images } from '../data/site';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)),
    [filter]
  );

  return (
    <PageTransition>
      <PageHero
        image={images.hero}
        eyebrow="Moments at SVS Grand"
        title="Gallery"
        subtitle="A glimpse into the spaces and details that define our world."
      />

      <section className="py-16 lg:py-24">
        <div className="container-luxe">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {galleryFilters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`relative rounded-full border px-6 py-2.5 font-sans text-xs uppercase tracking-wide2 transition-all duration-500 ease-luxe ${
                  filter === f
                    ? 'border-gold/60 bg-gold/10 text-gold'
                    : 'border-white/12 text-mist/70 hover:border-white/30 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Masonry */}
          <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((g, i) => (
                <motion.button
                  key={g.src}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActive(i)}
                  aria-label={`View ${g.alt}`}
                  className="group mb-5 block w-full break-inside-avoid overflow-hidden rounded-2xl border border-white/10 shadow-luxe"
                >
                  <div className="relative">
                    <LazyImage
                      src={g.src}
                      alt={g.alt}
                      className={`w-full ${g.span === 'tall' ? 'aspect-[3/4]' : g.span === 'wide' ? 'aspect-[4/3]' : 'aspect-square'}`}
                      imgClassName="transition-transform duration-[1.3s] ease-luxe group-hover:scale-110"
                    />
                    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="flex w-full items-center justify-between p-5">
                        <div className="text-left">
                          <p className="text-[10px] uppercase tracking-wide2 text-gold">{g.category}</p>
                          <p className="mt-1 font-serif text-lg text-white">{g.alt}</p>
                        </div>
                        <span className="glass flex h-10 w-10 items-center justify-center rounded-full text-gold">
                          <FiMaximize2 />
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <Lightbox items={filtered} index={active} onClose={() => setActive(null)} />
    </PageTransition>
  );
}
