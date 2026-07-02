import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Keyboard, Navigation, Zoom } from 'swiper/modules';
import { FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/zoom';

export default function Lightbox({ items, index, onClose }) {
  const open = index !== null && index >= 0;

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          data-theme="dark"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Image gallery"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="glass absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-full text-white transition-colors hover:text-gold"
          >
            <FiX className="text-xl" />
          </button>

          <button
            type="button"
            aria-label="Previous"
            className="lb-prev glass absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:text-gold sm:flex"
          >
            <FiChevronLeft className="text-2xl" />
          </button>
          <button
            type="button"
            aria-label="Next"
            className="lb-next glass absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-white transition-colors hover:text-gold sm:flex"
          >
            <FiChevronRight className="text-2xl" />
          </button>

          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <Swiper
              modules={[Navigation, Keyboard, Zoom]}
              initialSlide={index}
              keyboard={{ enabled: true }}
              zoom={{ maxRatio: 2.5 }}
              navigation={{ prevEl: '.lb-prev', nextEl: '.lb-next' }}
              spaceBetween={30}
              className="h-full w-full"
            >
              {items.map((it, i) => (
                <SwiperSlide key={i} className="flex items-center justify-center">
                  <div className="swiper-zoom-container flex h-full w-full items-center justify-center p-6 sm:p-16">
                    <img
                      src={it.src}
                      alt={it.alt}
                      className="max-h-[85vh] max-w-full rounded-xl object-contain shadow-luxe"
                    />
                  </div>
                  <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-sm text-mist/80">
                    {it.alt}
                  </p>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
