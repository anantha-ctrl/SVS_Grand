import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import Moment from '../../components/ui/Moment';
import Reveal from '../../components/ui/Reveal';

// Editorial pause — one confident statement, generous whitespace.
export default function Intro() {
  return (
    <section className="relative py-28 sm:py-36 lg:py-44">
      <div className="container-luxe">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal variant="fade">
            <span className="eyebrow">The Property</span>
          </Reveal>

          <Moment
            align="center"
            italic
            lines={['A landmark of', 'quiet grandeur.']}
            className="mt-8 text-4xl sm:text-6xl lg:text-7xl"
          />

          <Reveal variant="up" delay={0.2}>
            <p className="mx-auto mt-10 max-w-2xl text-base leading-relaxed text-mist/75 sm:text-lg">
              SVS Grand is where considered design meets genuine warmth. From the moment you arrive,
              every detail is arranged around a single idea — that you should feel completely,
              effortlessly at ease.
            </p>
          </Reveal>

          <Reveal variant="up" delay={0.3}>
            <Link
              to="/about"
              className="group mt-10 inline-flex items-center gap-2 text-xs uppercase tracking-luxe text-gold"
            >
              Discover our story
              <FiArrowUpRight className="transition-transform duration-500 ease-luxe group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
