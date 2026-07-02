import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiX, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Field from './Field';
import { api } from '../../lib/api';
import { useSiteContact } from '../../lib/content';
import { useSmoothScroll } from '../../lib/smoothScroll';

const initial = { name: '', phone: '', email: '', message: '' };

export default function EnquiryModal({ open, onClose }) {
  const contact = useSiteContact();
  const lenis = useSmoothScroll();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  // body scroll lock + ESC
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, lenis]);

  // reset shortly after closing
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => {
        setForm(initial);
        setErrors({});
        setStatus('idle');
      }, 300);
      return () => clearTimeout(t);
    }
  }, [open]);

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
      await api.contact(form);
      setStatus('sent');
      setForm(initial);
      setTimeout(onClose, 2200);
    } catch {
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          data-theme="dark"
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-ink/85 px-4 py-10 backdrop-blur-xl"
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-label="Enquiry form"
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="glass-strong relative w-full max-w-lg rounded-3xl p-7 shadow-luxe sm:p-9"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-mist transition-colors hover:border-gold/60 hover:text-gold"
            >
              <FiX />
            </button>

            <span className="eyebrow">Enquire</span>
            <h2 className="mt-3 font-serif text-3xl text-white sm:text-4xl">We would love to host you</h2>
            <span className="mt-4 block h-px w-20 bg-gold-line" />

            <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
              <Field id="name" label="Full Name" value={form.name} onChange={onChange} error={errors.name} autoComplete="name" />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="phone" label="Phone" type="tel" value={form.phone} onChange={onChange} error={errors.phone} autoComplete="tel" />
                <Field id="email" label="Email" type="email" value={form.email} onChange={onChange} error={errors.email} autoComplete="email" />
              </div>
              <Field as="textarea" id="message" label="Your Message" value={form.message} onChange={onChange} error={errors.message} />

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending' || status === 'sent'}
                  className="inline-flex items-center justify-center rounded-full bg-gold px-8 py-3.5 text-xs uppercase tracking-wide2 text-ink shadow-gold transition-all duration-500 hover:-translate-y-0.5 disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending…' : status === 'sent' ? 'Sent' : 'Send Enquiry'}
                </button>
                {contact.whatsappHref && (
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-wide2 text-mist/70 transition-colors hover:text-gold"
                  >
                    <FaWhatsapp className="text-base" /> or WhatsApp
                  </a>
                )}
              </div>

              <AnimatePresence mode="wait">
                {status === 'sent' && (
                  <motion.p
                    key="sent"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-gold"
                  >
                    <FiCheckCircle /> Thank you — we’ll get back to you soon.
                  </motion.p>
                )}
                {status === 'error' && (
                  <motion.p
                    key="error"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-2 text-sm text-mist"
                  >
                    <FiAlertCircle className="text-gold" /> Something went wrong — please call or WhatsApp us.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
