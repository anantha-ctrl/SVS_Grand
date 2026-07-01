// ============================================================
//  SVS GRAND — Central content + image manifest
//  Swap in real photos by replacing the URLs below (or drop
//  files into /public and point the paths at them).
// ============================================================

// Unsplash optimizer helper — keeps requests lean + responsive.
const u = (id, w = 1600, q = 70) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const brand = {
  name: 'SVS GRAND',
  tagline: 'Feel the Luxury',
  logo: '/logo.svg',
};

export const contact = {
  address: 'SVS Grand, MG Road, Banjara Hills, Hyderabad, Telangana 500034, India',
  phoneDisplay: '+91 98765 43210',
  phoneHref: 'tel:+919876543210',
  email: 'reservations@svsgrand.com',
  emailHref: 'mailto:reservations@svsgrand.com',
  hours: 'Reception open 24 × 7',
  mapEmbed:
    'https://www.google.com/maps?q=Banjara+Hills+Hyderabad&output=embed',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
    { label: 'Facebook', href: 'https://facebook.com', icon: 'facebook' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  ],
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
];

// Curated imagery ------------------------------------------------
export const images = {
  hero: u('1566073771259-6a8506099945', 2000, 72), // grand resort exterior
  building: u('1571003123894-1f0594d2b5d9', 1600),
  reception: u('1584132967334-10e028bd69f7', 1400),
  lobby: u('1445019980597-93fa8acb246c', 1400),
  suite: u('1590490360182-c33d57733427', 1400),
  ambience: u('1631049307264-da0ec9d70304', 1400),
};

export const stats = [
  { value: 120, suffix: '+', label: 'Luxury Rooms' },
  { value: 24, suffix: '×7', label: 'Reception' },
  { value: 100, suffix: '%', label: 'Free High-Speed WiFi' },
  { value: 15, suffix: 'k+', label: 'Happy Guests' },
  { value: 200, suffix: '+', label: 'Parking Spaces' },
  { value: 30, suffix: 'min', label: 'Room Service' },
];

export const facilities = [
  { icon: 'bed', title: 'Premium Rooms', desc: 'Spacious suites with plush bedding and curated interiors.' },
  { icon: 'clock', title: '24 × 7 Reception', desc: 'A warm welcome and assistance around the clock.' },
  { icon: 'snow', title: 'Air Conditioned', desc: 'Climate-controlled comfort in every corner.' },
  { icon: 'elevator', title: 'Lift Access', desc: 'Effortless movement across all floors.' },
  { icon: 'parking', title: 'Ample Parking', desc: 'Secure, valet-assisted parking for guests.' },
  { icon: 'wifi', title: 'Free WiFi', desc: 'Blazing-fast connectivity throughout the property.' },
  { icon: 'power', title: 'Power Backup', desc: 'Uninterrupted power, uninterrupted comfort.' },
  { icon: 'broom', title: 'Housekeeping', desc: 'Daily premium housekeeping and turndown service.' },
  { icon: 'room-service', title: 'Room Service', desc: 'Gourmet in-room dining, delivered swiftly.' },
  { icon: 'family', title: 'Family Friendly', desc: 'Thoughtful spaces for families and children.' },
  { icon: 'briefcase', title: 'Business Stay', desc: 'Workspaces and meeting rooms for professionals.' },
  { icon: 'shield', title: '24 × 7 Security', desc: 'CCTV surveillance and trained security staff.' },
];

export const galleryFilters = ['All', 'Exterior', 'Building', 'Reception', 'Lobby'];

export const gallery = [
  { src: u('1566073771259-6a8506099945', 1200), category: 'Exterior', alt: 'SVS Grand grand exterior at dusk', span: 'tall' },
  { src: u('1571003123894-1f0594d2b5d9', 1000), category: 'Building', alt: 'SVS Grand illuminated facade' },
  { src: u('1584132967334-10e028bd69f7', 1000), category: 'Reception', alt: 'Elegant reception desk' },
  { src: u('1445019980597-93fa8acb246c', 1200), category: 'Lobby', alt: 'Luxurious hotel lobby', span: 'wide' },
  { src: u('1590490360182-c33d57733427', 1000), category: 'Lobby', alt: 'Refined lounge seating' },
  { src: u('1618773928121-c32242e63f39', 1000), category: 'Reception', alt: 'Modern reception interior' },
  { src: u('1542314831-068cd1dbfeeb', 1200), category: 'Exterior', alt: 'Resort courtyard and pool', span: 'tall' },
  { src: u('1631049307264-da0ec9d70304', 1000), category: 'Lobby', alt: 'Ambient lounge lighting' },
  { src: u('1551882547-ff40c63fe5fa', 1200), category: 'Exterior', alt: 'Poolside evening ambience', span: 'wide' },
  { src: u('1596394516093-501ba68a0ba6', 1000), category: 'Building', alt: 'Architectural night view' },
  { src: u('1611892440504-42a792e24d32', 1000), category: 'Reception', alt: 'Welcoming arrival lounge' },
  { src: u('1520250497591-112f2f40a3f4', 1000), category: 'Building', alt: 'Contemporary tower facade' },
];

export const timeline = [
  { year: '2008', title: 'The Foundation', desc: 'SVS Grand opens its doors with a promise of timeless hospitality.' },
  { year: '2013', title: 'Grand Expansion', desc: 'Doubling our suites and unveiling our signature rooftop.' },
  { year: '2018', title: 'Award Recognition', desc: 'Recognised among the region’s finest for guest experience.' },
  { year: '2024', title: 'A New Era', desc: 'A complete reimagining — smart luxury for the modern traveller.' },
];

export const whyChoose = [
  { icon: 'sparkle', title: 'Curated Elegance', desc: 'Every interior is designed to feel effortlessly refined.' },
  { icon: 'heart', title: 'Heartfelt Service', desc: 'Anticipatory hospitality that remembers what matters.' },
  { icon: 'location', title: 'Prime Location', desc: 'Moments from the city’s finest destinations.' },
  { icon: 'shield', title: 'Safe & Secure', desc: 'Round-the-clock security and privacy assured.' },
];
