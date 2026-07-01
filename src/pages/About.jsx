import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import SectionTitle from '../components/ui/SectionTitle';
import Reveal, { RevealGroup, RevealItem } from '../components/ui/Reveal';
import LazyImage from '../components/ui/LazyImage';
import TiltCard from '../components/ui/TiltCard';
import Icon from '../components/ui/Icon';
import Button from '../components/ui/Button';
import { images, timeline, whyChoose } from '../data/site';

export default function About() {
  return (
    <PageTransition>
      <PageHero
        image={images.building}
        eyebrow="Our Story"
        title="About SVS Grand"
        subtitle="A legacy of refined hospitality, crafted for the modern traveller."
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal variant="right">
            <div className="group overflow-hidden rounded-[1.7rem] shadow-luxe">
              <LazyImage
                src={images.reception}
                alt="SVS Grand interior"
                className="aspect-[4/3] w-full"
                imgClassName="transition-transform duration-[1.4s] ease-luxe group-hover:scale-110"
              />
            </div>
          </Reveal>
          <div>
            <Reveal variant="fade"><span className="eyebrow">The SVS Grand Story</span></Reveal>
            <Reveal variant="up" delay={0.05}>
              <h2 className="mt-4 font-serif text-4xl leading-tight text-white sm:text-5xl">
                Timeless Elegance, Modern Comfort
              </h2>
            </Reveal>
            <Reveal variant="fade" delay={0.15}><span className="mt-6 block h-px w-24 bg-gold-line" /></Reveal>
            <Reveal variant="up" delay={0.2}>
              <p className="mt-6 text-mist/80">
                Since our founding, SVS Grand has stood for a singular idea — that true luxury lies
                in how you are made to feel. We blend elegant interiors, thoughtful amenities and
                genuinely warm service to create stays that linger in memory.
              </p>
            </Reveal>
            <Reveal variant="up" delay={0.3}>
              <p className="mt-4 text-mist/80">
                From business travellers seeking seamless comfort to families making memories, every
                guest is welcomed as our own. This is hospitality, elevated.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 lg:py-20">
        <div className="container-luxe grid gap-8 md:grid-cols-2">
          {[
            { icon: 'sparkle', tag: 'Our Mission', title: 'Hospitality Without Compromise', desc: 'To deliver exceptional, personalised experiences that exceed expectations at every touchpoint — making every guest feel valued, comfortable and inspired.' },
            { icon: 'location', tag: 'Our Vision', title: 'The Region’s Most Loved Hotel', desc: 'To be recognised as the definitive address for luxury hospitality — where design, service and warmth come together to set a new standard.' },
          ].map((c, i) => (
            <Reveal key={c.tag} variant="up" delay={i * 0.1}>
              <div className="glass-strong h-full rounded-3xl p-9 shadow-glass">
                <span className="glass inline-flex h-14 w-14 items-center justify-center rounded-2xl text-2xl text-gold">
                  <Icon name={c.icon} />
                </span>
                <p className="mt-6 eyebrow">{c.tag}</p>
                <h3 className="mt-3 font-serif text-2xl text-white sm:text-3xl">{c.title}</h3>
                <p className="mt-4 text-mist/75">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 lg:py-28">
        <div className="container-luxe">
          <SectionTitle eyebrow="Why Choose Us" title="Reasons Guests Return" intro="The details that turn a stay into a story." />
          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChoose.map((w) => (
              <RevealItem key={w.title} variant="up">
                <TiltCard className="h-full">
                  <div className="glass-strong group h-full rounded-3xl p-8 text-center transition-colors duration-500 hover:border-blue/40">
                    <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold/30 text-2xl text-gold transition-all duration-500 group-hover:scale-110 group-hover:shadow-gold">
                      <Icon name={w.icon} />
                    </span>
                    <h3 className="mt-6 font-serif text-xl text-white">{w.title}</h3>
                    <p className="mt-3 text-sm text-mist/70">{w.desc}</p>
                  </div>
                </TiltCard>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28">
        <div className="container-luxe">
          <SectionTitle eyebrow="Our Journey" title="A Legacy in the Making" />
          <div className="relative mx-auto mt-16 max-w-3xl">
            <div className="absolute left-[9px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent sm:left-[11px]" />
            <div className="space-y-10">
              {timeline.map((t) => (
                <Reveal key={t.year} variant="right">
                  <div className="relative pl-12 sm:pl-16">
                    <span className="absolute left-0 top-2 h-5 w-5 rounded-full border-2 border-gold bg-ink shadow-gold">
                      <span className="absolute inset-1 rounded-full bg-gold" />
                    </span>
                    <div className="glass-strong rounded-2xl p-6">
                      <p className="font-serif text-3xl text-gradient-gold">{t.year}</p>
                      <h3 className="mt-2 font-serif text-xl text-white">{t.title}</h3>
                      <p className="mt-2 text-sm text-mist/70">{t.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24 text-center lg:pb-32">
        <div className="container-luxe">
          <Reveal variant="up">
            <h2 className="mx-auto max-w-2xl font-serif text-3xl text-white sm:text-4xl">
              Discover the SVS Grand difference for yourself.
            </h2>
            <div className="mt-8 flex justify-center gap-4">
              <Button to="/facilities" variant="gold">Our Facilities</Button>
              <Button to="/contact" variant="outline">Plan Your Stay</Button>
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
