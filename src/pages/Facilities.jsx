import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import PageTransition from '../components/ui/PageTransition';
import Chapter from '../components/ui/Chapter';
import Moment from '../components/ui/Moment';
import Reveal from '../components/ui/Reveal';
import LazyImage from '../components/ui/LazyImage';
import TiltCard from '../components/ui/TiltCard';
import ScrollScene from '../components/ui/ScrollScene';
import { facilityShowcase } from '../data/site';
import { useImages } from '../lib/content';

// Slot key per showcase item — matches admin Facilities slots.
const FACILITY_KEYS = ['suite', 'dining', 'lobby', 'banquet', 'parking', 'ambience'];

function FacilityRow({ item, flip }) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
      {/* Image — cinematic + 3D scroll motion + hover tilt */}
      <ScrollScene intensity={14} className={`${flip ? 'lg:order-2' : ''}`} data-theme="dark">
        <TiltCard intensity={8} className="group relative overflow-hidden rounded-sm shadow-luxe">
          <LazyImage
            src={item.image}
            alt={item.title}
            className="aspect-[4/3] w-full lg:aspect-[5/4]"
            imgClassName="cinematic scale-[1.04] group-hover:scale-110"
          />
          {/* cinematic grade */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-blue-deep/25 mix-blend-soft-light" />
          <div className="pointer-events-none absolute inset-0" style={{ boxShadow: 'inset 0 0 110px 28px rgba(6,13,26,0.72)' }} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        </TiltCard>
      </ScrollScene>

      {/* Text */}
      <div className={flip ? 'lg:order-1 lg:pr-10' : 'lg:pl-10'}>
        <Reveal variant="fade">
          <span className="font-serif text-2xl text-gold/50">{item.no}</span>
        </Reveal>
        <Moment lines={[item.title]} className="mt-3 text-4xl sm:text-5xl lg:text-6xl" />
        <Reveal variant="up" delay={0.15}>
          <p className="mt-6 max-w-md text-base leading-relaxed text-mist/75 sm:text-lg">
            {item.line}
          </p>
        </Reveal>
      </div>
    </div>
  );
}

export default function Facilities() {
  const images = useImages();
  const showcase = facilityShowcase.map((item, i) => ({
    ...item,
    image: images[FACILITY_KEYS[i]] || item.image,
  }));
  return (
    <PageTransition>
      <Chapter image={images.lobby} alt="SVS Grand facilities" height="min-h-[80vh]" align="bottom" priority>
        <Reveal variant="fade" className="pb-2">
          <span className="eyebrow">Facilities</span>
        </Reveal>
        <Moment align="center" lines={['The Collection']} className="text-6xl sm:text-7xl lg:text-8xl" />
      </Chapter>

      <section className="py-24 sm:py-32">
        <div className="container-luxe space-y-24 sm:space-y-36">
          {showcase.map((item, i) => (
            <FacilityRow key={item.no} item={item} flip={i % 2 === 1} />
          ))}
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-white/10 py-24 text-center sm:py-32">
        <div className="container-luxe">
          <Moment align="center" lines={['See it all in', 'our gallery.']} className="mx-auto text-4xl sm:text-6xl" />
          <Reveal variant="up" delay={0.2}>
            <Link
              to="/gallery"
              className="group mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-luxe text-gold"
            >
              View the gallery
              <FiArrowRight className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
