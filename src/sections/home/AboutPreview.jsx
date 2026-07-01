import Reveal from '../../components/ui/Reveal';
import Button from '../../components/ui/Button';
import LazyImage from '../../components/ui/LazyImage';
import { images } from '../../data/site';

export default function AboutPreview() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="container-luxe grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left image */}
        <Reveal variant="right">
          <div className="group relative">
            <div className="absolute -inset-3 rounded-[2rem] border border-gold/20 opacity-60" />
            <div className="overflow-hidden rounded-[1.7rem] shadow-luxe">
              <LazyImage
                src={images.reception}
                alt="SVS Grand elegant reception"
                className="aspect-[4/5] w-full sm:aspect-[5/5]"
                imgClassName="transition-transform duration-[1.4s] ease-luxe group-hover:scale-110"
              />
            </div>
            {/* floating badge */}
            <div className="glass-strong absolute -bottom-6 -right-4 rounded-2xl px-6 py-5 shadow-glass sm:-right-8">
              <p className="font-serif text-3xl text-gradient-gold">5★</p>
              <p className="text-[11px] uppercase tracking-wide2 text-mist/70">Rated Luxury</p>
            </div>
          </div>
        </Reveal>

        {/* Right copy */}
        <div>
          <Reveal variant="fade">
            <span className="eyebrow">About SVS Grand</span>
          </Reveal>
          <Reveal variant="up" delay={0.05}>
            <h2 className="mt-4 font-serif text-4xl leading-tight text-white balance sm:text-5xl">
              Welcome to <span className="text-gradient-gold">SVS GRAND</span>
            </h2>
          </Reveal>
          <Reveal variant="fade" delay={0.15}>
            <span className="mt-6 block h-px w-24 bg-gold-line" />
          </Reveal>
          <Reveal variant="up" delay={0.2}>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-mist/80 sm:text-lg">
              SVS Grand combines luxury, comfort and exceptional hospitality to create memorable
              experiences for business travelers and families. Every detail — from our curated
              interiors to our attentive service — is designed to make you feel truly at home.
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.3}>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {[
                ['Refined Interiors', 'Timeless design in every space'],
                ['Warm Hospitality', 'Service that anticipates you'],
              ].map(([t, d]) => (
                <div key={t} className="border-l border-gold/40 pl-4">
                  <p className="font-serif text-lg text-white">{t}</p>
                  <p className="mt-1 text-sm text-mist/60">{d}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal variant="up" delay={0.4}>
            <div className="mt-10">
              <Button to="/about" variant="gold">
                Learn More
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
