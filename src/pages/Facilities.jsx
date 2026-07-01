import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import SectionTitle from '../components/ui/SectionTitle';
import { RevealGroup, RevealItem } from '../components/ui/Reveal';
import TiltCard from '../components/ui/TiltCard';
import Icon from '../components/ui/Icon';
import Button from '../components/ui/Button';
import { facilities, images } from '../data/site';

export default function Facilities() {
  return (
    <PageTransition>
      <PageHero
        image={images.lobby}
        eyebrow="What We Offer"
        title="World-Class Facilities"
        subtitle="Every amenity, thoughtfully provided — so you can simply relax."
      />

      <section className="py-20 lg:py-28">
        <div className="container-luxe">
          <SectionTitle
            eyebrow="Premium Amenities"
            title="Comfort in Every Detail"
            intro="From round-the-clock service to seamless connectivity, SVS Grand is designed around your every need."
          />

          <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {facilities.map((f) => (
              <RevealItem key={f.title} variant="scale">
                <TiltCard className="h-full" intensity={8}>
                  <div className="glass-strong group relative h-full overflow-hidden rounded-3xl p-8 transition-all duration-500 hover:border-blue/50 hover:shadow-glow">
                    {/* blue glow on hover */}
                    <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

                    <span
                      style={{ transform: 'translateZ(40px)' }}
                      className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-gold/30 bg-white/[0.03] text-3xl text-gold transition-all duration-500 group-hover:scale-110 group-hover:border-gold/70 group-hover:text-gold-soft group-hover:shadow-gold"
                    >
                      <Icon name={f.icon} />
                    </span>

                    <h3 className="relative mt-7 font-serif text-2xl text-white" style={{ transform: 'translateZ(25px)' }}>
                      {f.title}
                    </h3>
                    <p className="relative mt-3 text-sm leading-relaxed text-mist/70" style={{ transform: 'translateZ(15px)' }}>
                      {f.desc}
                    </p>

                    <span className="mt-6 block h-px w-0 bg-gold-line transition-all duration-500 group-hover:w-full" />
                  </div>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* CTA band */}
      <section className="pb-24 lg:pb-32">
        <div className="container-luxe">
          <div className="glass-strong flex flex-col items-center gap-6 rounded-[2rem] px-8 py-14 text-center shadow-glass sm:px-16">
            <h2 className="max-w-2xl font-serif text-3xl text-white sm:text-4xl">
              Ready to experience these facilities in person?
            </h2>
            <div className="flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="gold">Book Now</Button>
              <Button to="/gallery" variant="outline">Explore Gallery</Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
