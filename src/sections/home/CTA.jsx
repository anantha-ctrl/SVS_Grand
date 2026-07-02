import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import Moment from '../../components/ui/Moment';
import Reveal from '../../components/ui/Reveal';
import { contact } from '../../data/site';

// Understated closing invitation — no loud banner.
export default function CTA() {
  return (
    <section className="relative py-28 text-center sm:py-36">
      <div className="container-luxe">
        <Reveal variant="fade">
          <span className="eyebrow">Your Stay Awaits</span>
        </Reveal>

        <Moment
          align="center"
          lines={['Begin your', 'SVS Grand story.']}
          className="mx-auto mt-8 max-w-3xl text-4xl sm:text-6xl"
        />

        <Reveal variant="up" delay={0.2}>
          <div className="mt-12 flex flex-col items-center justify-center gap-8 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-luxe text-fg"
            >
              <span className="relative">
                Contact Us
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-luxe group-hover:scale-x-100" />
              </span>
              <FiArrowRight className="text-gold transition-transform duration-500 ease-luxe group-hover:translate-x-1.5" />
            </Link>

            <a
              href={contact.phoneHref}
              className="text-xs uppercase tracking-luxe text-mist/70 transition-colors hover:text-gold"
            >
              or call {contact.phoneDisplay}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
