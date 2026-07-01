import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheckCircle } from 'react-icons/fi';
import PageTransition from '../components/ui/PageTransition';
import PageHero from '../components/ui/PageHero';
import Reveal from '../components/ui/Reveal';
import Button from '../components/ui/Button';
import Field from '../components/ui/Field';
import { contact, images } from '../data/site';

const infoCards = [
  { icon: FiMapPin, label: 'Visit Us', value: contact.address },
  { icon: FiPhone, label: 'Call Us', value: contact.phoneDisplay, href: contact.phoneHref },
  { icon: FiMail, label: 'Email Us', value: contact.email, href: contact.emailHref },
  { icon: FiClock, label: 'Reception', value: contact.hours },
];

const initial = { name: '', phone: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Please enter your name.';
    if (!/^[+\d][\d\s-]{7,}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = 'Enter a valid email.';
    if (form.message.trim().length < 10) e.message = 'Message must be at least 10 characters.';
    return e;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);
    if (Object.keys(eObj).length === 0) {
      // Demo: no backend — surface success. Wire to an API/email service here.
      setSent(true);
      setForm(initial);
      setTimeout(() => setSent(false), 5000);
    }
  };

  return (
    <PageTransition>
      <PageHero
        image={images.reception}
        eyebrow="We’d Love to Hear From You"
        title="Contact Us"
        subtitle="Reservations, enquiries or a warm hello — our team is always ready."
      />

      <section className="py-20 lg:py-28">
        <div className="container-luxe">
          {/* Info cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {infoCards.map((c, i) => (
              <Reveal key={c.label} variant="up" delay={i * 0.08}>
                <div className="glass-strong group h-full rounded-2xl p-7 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold/40">
                  <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-2xl text-gold transition-all duration-500 group-hover:shadow-gold">
                    <c.icon />
                  </span>
                  <p className="mt-5 eyebrow">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} className="mt-2 block text-sm text-mist/80 transition-colors hover:text-gold">
                      {c.value}
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-mist/80">{c.value}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          {/* Form + Map */}
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal variant="right">
              <div className="glass-strong rounded-3xl p-8 shadow-glass sm:p-10">
                <h2 className="font-serif text-3xl text-white">Send a Message</h2>
                <span className="mt-4 block h-px w-20 bg-gold-line" />

                <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
                  <Field id="name" label="Full Name" value={form.name} onChange={onChange} error={errors.name} autoComplete="name" />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="phone" label="Phone" type="tel" value={form.phone} onChange={onChange} error={errors.phone} autoComplete="tel" />
                    <Field id="email" label="Email" type="email" value={form.email} onChange={onChange} error={errors.email} autoComplete="email" />
                  </div>
                  <Field as="textarea" id="message" label="Your Message" value={form.message} onChange={onChange} error={errors.message} />

                  <div className="flex items-center gap-4 pt-2">
                    <Button type="submit" variant="gold">Send Message</Button>
                    <AnimatePresence>
                      {sent && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-sm text-gold"
                        >
                          <FiCheckCircle /> Message sent — thank you!
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </form>
              </div>
            </Reveal>

            <Reveal variant="left">
              <div className="glass-strong h-full overflow-hidden rounded-3xl p-2 shadow-glass">
                <iframe
                  title="SVS Grand location map"
                  src={contact.mapEmbed}
                  className="h-full min-h-[420px] w-full rounded-[1.35rem] grayscale-[0.3] contrast-125"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
