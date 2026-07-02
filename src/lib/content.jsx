import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';
import { images as defaultImages, gallery as defaultGallery, contact as defaultContact } from '../data/site';

// Provides live content from the backend, merged over the static defaults
// in site.js. If the API is unavailable the site still renders normally.
const ContentContext = createContext({
  images: defaultImages,
  gallery: defaultGallery,
  contact: defaultContact,
  ready: false,
});

export const useContent = () => useContext(ContentContext);
export const useImages = () => useContent().images;
export const useGallery = () => useContent().gallery;
export const useSiteContact = () => useContent().contact;

const spanFor = (i) => (i % 5 === 0 ? 'wide' : i % 3 === 0 ? 'tall' : undefined);

// Rebuild derived href fields from possibly-overridden values.
function mergeContact(overrides = {}) {
  const c = { ...defaultContact, ...overrides };
  if (overrides.phone) {
    c.phoneDisplay = overrides.phone;
    c.phoneHref = 'tel:' + overrides.phone.replace(/[^\d+]/g, '');
  }
  if (overrides.email) {
    c.email = overrides.email;
    c.emailHref = 'mailto:' + overrides.email;
  }
  if (overrides.whatsapp) {
    const digits = overrides.whatsapp.replace(/\D/g, '');
    c.whatsapp = digits;
    c.whatsappHref = `https://wa.me/${digits}?text=Hi%20SVS%20Grand%2C%20I%27d%20like%20to%20enquire.`;
  }
  if (overrides.address) c.address = overrides.address;
  return c;
}

export default function ContentProvider({ children }) {
  const [value, setValue] = useState({
    images: defaultImages,
    gallery: defaultGallery,
    contact: defaultContact,
    ready: false,
  });

  useEffect(() => {
    let alive = true;
    api
      .content()
      .then((data) => {
        if (!alive) return;
        const images = { ...defaultImages, ...(data.images || {}) };
        const gallery =
          Array.isArray(data.gallery) && data.gallery.length
            ? data.gallery.map((g, i) => ({ ...g, span: g.span || spanFor(i) }))
            : defaultGallery;
        const contact = mergeContact(data.contact || {});
        setValue({ images, gallery, contact, ready: true });
      })
      .catch(() => alive && setValue((v) => ({ ...v, ready: true })));
    return () => {
      alive = false;
    };
  }, []);

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}
