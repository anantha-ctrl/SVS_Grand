import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, EffectFade, Keyboard } from 'swiper/modules';
import { FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';

import PageTransition from '../components/ui/PageTransition';
import Chapter from '../components/ui/Chapter';
import Moment from '../components/ui/Moment';
import Reveal from '../components/ui/Reveal';
import LazyImage from '../components/ui/LazyImage';
import Lightbox from '../components/ui/Lightbox';
import TiltCard from '../components/ui/TiltCard';
import ScrollScene from '../components/ui/ScrollScene';
import { galleryFilters } from '../data/site';
import { useImages, useGallery } from '../lib/content';

export default function Gallery() {
  const images = useImages();
  const gallery = useGallery();
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(null);

  const filtered = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((g) => g.category === filter)),
    [filter, gallery]
  );

  return (
    <PageTransition>
      <Chapter image={images.hero} alt="SVS Grand gallery" height="min-h-[70vh]" align="bottom" priority>
        <Reveal variant="fade" className="pb-2">
          <span className="eyebrow">Gallery</span>
        </Reveal>
        <Moment align="center" lines={['Moments']} className="text-6xl sm:text-7xl lg:text-8xl" />
      </Chapter>

      {/* Immersive full-width carousel */}
      <section data-theme="dark" className="relative py-16 sm:py-20">
        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation, EffectFade, Keyboard]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            keyboard={{ enabled: true }}
            loop
            autoplay={{ delay: 4200, disableOnInteraction: false }}
            navigation={{ prevEl: '.g-prev', nextEl: '.g-next' }}
            className="h-[62vh] min-h-[380px] w-full"
          >
            {gallery.slice(0, 8).map((g, i) => (
              <SwiperSlide key={g.src}>
                <div className="relative h-full w-full">
                  <img src={g.src} alt={g.alt} className="cinematic h-full w-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-ink/40" />
                  <div className="pointer-events-none absolute inset-0 bg-blue-deep/25 mix-blend-soft-light" />
                  <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 160px 50px rgba(6,13,26,0.8)' }} />
                  <div className="container-luxe absolute inset-x-0 bottom-10">
                    <p className="text-[11px] uppercase tracking-luxe text-gold">{g.category}</p>
                    <p className="mt-2 font-serif text-2xl text-white sm:text-3xl">{g.alt}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* minimal arrows */}
          <button
            aria-label="Previous"
            className="g-prev glass absolute left-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button
            aria-label="Next"
            className="g-next glass absolute right-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
          >
            <FiChevronRight className="text-2xl" />
          </button>
        </div>
      </section>

      {/* Browse all — filters + masonry + lightbox */}
      <section className="pb-28 sm:pb-36">
        <div className="container-luxe">
          <div className="flex flex-col items-center gap-8">
            <Reveal variant="fade">
              <span className="eyebrow">Browse the Collection</span>
            </Reveal>
            <div className="flex flex-wrap justify-center gap-3">
              {galleryFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-6 py-2.5 text-xs uppercase tracking-wide2 transition-all duration-500 ease-luxe ${
                    filter === f
                      ? 'border-gold/60 bg-gold/10 text-gold'
                      : 'border-white/12 text-mist/70 hover:border-gold/40 hover:text-fg'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((g, i) => (
                <motion.button
                  key={g.src}
                  type="button"
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setActive(i)}
                  aria-label={`View ${g.alt}`}
                  data-theme="dark"
                  className="group mb-5 block w-full break-inside-avoid"
                >
                  <ScrollScene intensity={9} fade={false}>
                  <TiltCard
                    intensity={9}
                    className="relative overflow-hidden rounded-sm border border-white/10 shadow-luxe"
                  >
                    <LazyImage
                      src={g.src}
                      alt={g.alt}
                      className={`w-full ${g.span === 'tall' ? 'aspect-[3/4]' : g.span === 'wide' ? 'aspect-[4/3]' : 'aspect-square'}`}
                      imgClassName="cinematic scale-[1.04] group-hover:scale-110"
                    />
                    {/* persistent cinematic grade */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 bg-blue-deep/25 mix-blend-soft-light" />
                    <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 90px 22px rgba(6,13,26,0.72)' }} />
                    {/* gloss sweep that follows the 3D tilt */}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    <div
                      className="absolute inset-0 flex items-end bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      style={{ transform: 'translateZ(40px)' }}
                    >
                      <div className="flex w-full items-center justify-between p-5">
                        <p className="text-left font-serif text-lg text-white">{g.alt}</p>
                        <span className="glass flex h-9 w-9 items-center justify-center rounded-full text-gold">
                          <FiMaximize2 />
                        </span>
                      </div>
                    </div>
                  </TiltCard>
                  </ScrollScene>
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
