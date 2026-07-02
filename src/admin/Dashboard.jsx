import { useState } from 'react';
import { FiLogOut, FiExternalLink } from 'react-icons/fi';
import { api } from '../lib/api';
import { brand } from '../data/site';
import ImageManager from './ImageManager';
import GalleryManager from './GalleryManager';
import Settings from './Settings';
import Enquiries from './Enquiries';

const HOME_SLOTS = [
  { slot: 'hero', label: 'Home Hero — Building (day)' },
  { slot: 'heroNight', label: 'Night Building' },
  { slot: 'building', label: 'Building (About / banners)' },
];

const FACILITY_SLOTS = [
  { slot: 'suite', label: 'Rooms & Suites' },
  { slot: 'dining', label: 'Dining' },
  { slot: 'lobby', label: 'Lobby & Reception' },
  { slot: 'banquet', label: 'Events & Banquets' },
  { slot: 'parking', label: 'Parking & Arrival' },
  { slot: 'ambience', label: 'Comfort & Connectivity' },
  { slot: 'reception', label: 'Reception photo' },
];

const TABS = [
  { key: 'home', label: 'Home & Building' },
  { key: 'facilities', label: 'Facilities' },
  { key: 'gallery', label: 'Gallery' },
  { key: 'enquiries', label: 'Enquiries' },
  { key: 'settings', label: 'Settings' },
];

export default function Dashboard({ user, onLogout }) {
  const [tab, setTab] = useState('home');

  const logout = async () => {
    try {
      await api.logout();
    } finally {
      onLogout();
    }
  };

  return (
    <div data-theme="dark" className="min-h-screen bg-ink text-mist">
      {/* Top bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-navy/70 px-5 py-4 backdrop-blur-xl sm:px-8">
        <div className="flex items-center gap-3">
          <img src={brand.logo} alt="" className="h-9 w-9" />
          <div className="leading-none">
            <p className="font-serif text-lg text-white">
              SVS <span className="text-gold">GRAND</span>
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-luxe text-mist/50">Admin Panel</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 text-xs uppercase tracking-wide2 text-mist/70 hover:text-gold sm:inline-flex"
          >
            View site <FiExternalLink />
          </a>
          <span className="hidden text-xs text-mist/50 sm:inline">{user?.username}</span>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-wide2 text-mist transition-colors hover:border-gold/50 hover:text-gold"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
        {/* Tabs */}
        <nav className="mb-8 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-wide2 transition-colors ${
                tab === t.key ? 'bg-gold text-ink' : 'border border-white/12 text-mist/70 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>

        <h1 className="mb-6 font-serif text-3xl text-white">
          {TABS.find((t) => t.key === tab)?.label}
        </h1>

        {tab === 'home' && (
          <ImageManager
            section="home"
            slots={HOME_SLOTS}
            note="Replace the building photos shown across the site. Leaving a slot on “Default” uses the built-in image."
          />
        )}
        {tab === 'facilities' && (
          <ImageManager
            section="facilities"
            slots={FACILITY_SLOTS}
            note="Each facility on the public Facilities page uses the matching photo here."
          />
        )}
        {tab === 'gallery' && <GalleryManager />}
        {tab === 'enquiries' && <Enquiries />}
        {tab === 'settings' && <Settings />}
      </div>
    </div>
  );
}
