import { Link } from 'react-router-dom';
import { FiInstagram, FiFacebook, FiTwitter, FiLinkedin, FiMapPin, FiPhone, FiMail, FiArrowUp } from 'react-icons/fi';
import { brand, navLinks, facilities } from '../../data/site';
import { useSmoothScroll } from '../../lib/smoothScroll';
import { useSiteContact } from '../../lib/content';

const socialIcons = { instagram: FiInstagram, facebook: FiFacebook, twitter: FiTwitter, linkedin: FiLinkedin };

export default function Footer() {
  const lenis = useSmoothScroll();
  const contact = useSiteContact();
  const toTop = () => (lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: 'smooth' }));

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-navy/40">
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-[80vw] -translate-x-1/2 rounded-full bg-blue/10 blur-[120px]" />

      <div className="container-luxe relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-3">
              <img src={brand.logo} alt="" className="h-12 w-12" />
              <span className="font-serif text-2xl tracking-wide2 text-fg">
                SVS <span className="text-gold">GRAND</span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist/70">
              Where timeless elegance meets modern comfort. Experience five-star hospitality crafted around you.
            </p>
            <div className="mt-6 flex gap-3">
              {contact.socials.map((s) => {
                const Ico = socialIcons[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={s.label}
                    className="glass flex h-10 w-10 items-center justify-center rounded-full text-mist transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:text-gold"
                  >
                    <Ico />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-serif text-lg">Explore</h4>
            <span className="mt-3 block h-px w-10 bg-gold-line" />
            <ul className="mt-5 space-y-3">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="group inline-flex items-center gap-2 text-sm text-mist/70 transition-colors hover:text-gold"
                  >
                    <span className="h-px w-0 bg-gold transition-all duration-300 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Facilities */}
          <div>
            <h4 className="font-serif text-lg">Facilities</h4>
            <span className="mt-3 block h-px w-10 bg-gold-line" />
            <ul className="mt-5 space-y-3">
              {facilities.slice(0, 6).map((f) => (
                <li key={f.title} className="text-sm text-mist/70">
                  {f.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg">Get in Touch</h4>
            <span className="mt-3 block h-px w-10 bg-gold-line" />
            <ul className="mt-5 space-y-4 text-sm text-mist/70">
              <li className="flex gap-3">
                <FiMapPin className="mt-1 shrink-0 text-gold" />
                <span>{contact.address}</span>
              </li>
              <li className="flex gap-3">
                <FiPhone className="mt-1 shrink-0 text-gold" />
                <a href={contact.phoneHref} className="hover:text-gold">{contact.phoneDisplay}</a>
              </li>
              <li className="flex gap-3">
                <FiMail className="mt-1 shrink-0 text-gold" />
                <a href={contact.emailHref} className="hover:text-gold">{contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs tracking-wide2 text-mist/50">
            © {new Date().getFullYear()} {brand.name}. All rights reserved. Designed and Developed By <a href="https://cloudhawk.in/">CloudHawk</a>.
          </p>
          <button
            type="button"
            onClick={toTop}
            className="group flex items-center gap-2 text-xs uppercase tracking-wide2 text-mist/60 transition-colors hover:text-gold"
          >
            Back to top
            <span className="glass flex h-8 w-8 items-center justify-center rounded-full transition-transform group-hover:-translate-y-1">
              <FiArrowUp />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
