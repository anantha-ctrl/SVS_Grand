import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import PageTransition from '../components/ui/PageTransition';
import Chapter from '../components/ui/Chapter';
import Moment from '../components/ui/Moment';
import Reveal from '../components/ui/Reveal';
import LazyImage from '../components/ui/LazyImage';
import { whyChoose } from '../data/site';
import { useImages } from '../lib/content';

export default function About() {
  const images = useImages();
  return (
    <PageTransition>
      {/* Chapter opener */}
      <Chapter image={images.building} alt="SVS Grand" height="min-h-[80vh]" align="bottom" priority>
        <Reveal variant="fade" className="pb-2">
          <span className="eyebrow">About Us</span>
        </Reveal>
        <Moment align="center" lines={['Our Story']} className="text-6xl sm:text-7xl lg:text-8xl" />
      </Chapter>

      {/* Split story */}
      <section className="py-24 sm:py-32">
        <div className="container-luxe grid items-center gap-14 lg:grid-cols-2 lg:gap-24">
          <Reveal variant="right">
            <div className="group overflow-hidden rounded-sm shadow-luxe">
              <LazyImage
                src={images.reception}
                alt="Inside SVS Grand"
                className="aspect-[4/5] w-full"
                imgClassName="transition-transform duration-[1.5s] ease-luxe group-hover:scale-105"
              />
            </div>
          </Reveal>

          <div>
            <Reveal variant="fade">
              <span className="eyebrow">Our Philosophy</span>
            </Reveal>
            <Moment
              lines={['Luxury, felt', 'in the details.']}
              className="mt-6 text-4xl sm:text-5xl"
            />
            <Reveal variant="up" delay={0.2}>
              <p className="mt-8 max-w-lg text-base leading-relaxed text-mist/80 sm:text-lg">
                We believe true luxury is quiet. It lives in the softness of fine linen, the calm of
                a considered space, and the grace of a team that anticipates before you ask.
              </p>
            </Reveal>
            <Reveal variant="up" delay={0.3}>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-mist/70">
                SVS Grand was built to be more than a place to stay — a landmark where business
                travellers and families alike feel genuinely looked after.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why choose — large spaced serif statements */}
      <section className="border-t border-white/10 py-24 sm:py-32">
        <div className="container-luxe">
          <Reveal variant="fade">
            <span className="eyebrow">Why Choose SVS Grand</span>
          </Reveal>

          <div className="mt-14 space-y-14 sm:mt-20 sm:space-y-20">
            {whyChoose.map((w, i) => (
              <Reveal key={w.title} variant="up" delay={0.05}>
                <div className="flex flex-col gap-4 border-b border-white/10 pb-14 sm:flex-row sm:items-end sm:justify-between sm:pb-20">
                  <div className="flex items-baseline gap-6">
                    <span className="font-serif text-xl text-gold/60">0{i + 1}</span>
                    <h3 className="max-w-2xl font-serif text-4xl leading-tight sm:text-5xl lg:text-6xl">
                      {w.title}
                    </h3>
                  </div>
                  <p className="max-w-sm text-mist/70 sm:text-right">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="py-24 text-center sm:py-32">
        <div className="container-luxe">
          <Moment align="center" lines={['Come, feel it', 'for yourself.']} className="mx-auto text-4xl sm:text-6xl" />
          <Reveal variant="up" delay={0.2}>
            <Link
              to="/facilities"
              className="group mt-10 inline-flex items-center gap-3 text-xs uppercase tracking-luxe text-gold"
            >
              Explore our facilities
              <FiArrowRight className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
