import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiMapPin, FiPhone, FiMail, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import PageTransition from '../components/ui/PageTransition';
import Chapter from '../components/ui/Chapter';
import Moment from '../components/ui/Moment';
import Reveal from '../components/ui/Reveal';
import Field from '../components/ui/Field';
import { useImages, useSiteContact } from '../lib/content';
import { api } from '../lib/api';

const initial = { name: '', phone: '', email: '', message: '' };

export default function Contact() {
  const images = useImages();
  const contact = useSiteContact();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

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

  const onSubmit = async (e) => {
    e.preventDefault();
    const eObj = validate();
    setErrors(eObj);
    if (Object.keys(eObj).length) return;

    setStatus('sending');
    try {
      await api.contact(form); // PHP + PHPMailer SMTP
      setStatus('sent');
      setForm(initial);
      setTimeout(() => setStatus('idle'), 6000);
    } catch {
      setStatus('error');
    }
  };

  const details = [
    { icon: FiMapPin, label: 'Address', value: contact.address },
    { icon: FiPhone, label: 'Phone', value: contact.phoneDisplay, href: contact.phoneHref },
    { icon: FiMail, label: 'Email', value: contact.email, href: contact.emailHref },
    { icon: FiClock, label: 'Reception', value: contact.hours },
  ];

  return (
    <PageTransition>
      <Chapter image={images.ambience} alt="Contact SVS Grand" height="min-h-[70vh]" align="bottom" priority>
        <Reveal variant="fade" className="pb-2">
          <span className="eyebrow">Contact Us</span>
        </Reveal>
        <Moment align="center" lines={['Get in Touch']} className="text-6xl sm:text-7xl lg:text-8xl" />
      </Chapter>

      <section className="py-24 sm:py-32">
        <div className="container-luxe grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* Left: details + quick actions */}
          <div>
            <Moment lines={['We would love', 'to host you.']} className="text-4xl sm:text-5xl" />
            <Reveal variant="up" delay={0.15}>
              <p className="mt-6 max-w-md text-mist/75">
                Reservations, enquiries or a warm hello — reach us any way you prefer. Our reception
                is available around the clock.
              </p>
            </Reveal>

            <div className="mt-12 space-y-8">
              {details.map((d, i) => (
                <Reveal key={d.label} variant="up" delay={i * 0.06}>
                  <div className="flex gap-5 border-b border-white/10 pb-8">
                    <span className="mt-1 text-xl text-gold">
                      <d.icon />
                    </span>
                    <div>
                      <p className="text-[11px] uppercase tracking-luxe text-mist/50">{d.label}</p>
                      {d.href ? (
                        <a href={d.href} className="mt-1 block text-lg text-fg transition-colors hover:text-gold">
                          {d.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-lg text-fg">{d.value}</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Quick actions */}
            <Reveal variant="up" delay={0.2}>
              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group inline-flex items-center gap-2 rounded-full border border-gold/50 px-7 py-3.5 text-xs uppercase tracking-wide2 text-gold transition-all duration-500 hover:-translate-y-0.5 hover:bg-gold/10"
                >
                  <FaWhatsapp className="text-base" /> WhatsApp
                </a>
                <a
                  href={contact.phoneHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-blue px-7 py-3.5 text-xs uppercase tracking-wide2 text-white shadow-glow transition-all duration-500 hover:-translate-y-0.5"
                >
                  <FiPhone className="text-base" /> Call Now
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal variant="left">
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <Field id="name" label="Full Name" value={form.name} onChange={onChange} error={errors.name} autoComplete="name" />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="phone" label="Phone" type="tel" value={form.phone} onChange={onChange} error={errors.phone} autoComplete="tel" />
                <Field id="email" label="Email" type="email" value={form.email} onChange={onChange} error={errors.email} autoComplete="email" />
              </div>
              <Field as="textarea" id="message" label="Your Message" value={form.message} onChange={onChange} error={errors.message} />

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-gold px-9 py-3.5 text-xs uppercase tracking-wide2 text-ink shadow-gold transition-all duration-500 hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>

                <AnimatePresence mode="wait">
                  {status === 'sent' && (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-gold"
                    >
                      <FiCheckCircle /> Thank you — we’ll get back to you soon.
                    </motion.span>
                  )}
                  {status === 'error' && (
                    <motion.span
                      key="error"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center gap-2 text-sm text-mist"
                    >
                      <FiAlertCircle className="text-gold" /> Something went wrong — please call or WhatsApp us.
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </Reveal>
        </div>

        {/* Map */}
        <div className="container-luxe mt-20">
          <Reveal variant="up">
            <div className="overflow-hidden rounded-sm border border-white/10">
              <iframe
                title="SVS Grand location"
                src={contact.mapEmbed}
                className="h-[420px] w-full grayscale-[0.25] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
