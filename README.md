# SVS GRAND — Luxury Hotel Website

An editorial, cinematic portfolio website for **SVS Grand**, Dindigul (Tamil Nadu).
Full-bleed photography, elegant serif headlines, scroll-driven reveals and CSS-3D depth —
plus a password-protected **admin panel**, **live image management**, **contact / enquiry email**,
and a **dark / light theme toggle**.

Front end: **React 19 + Vite**. Back end: **PHP + MySQL** (see [`ADMIN_SETUP.md`](ADMIN_SETUP.md)).

## Architecture

```mermaid
flowchart TD
    subgraph Client["🌐 Browser"]
        SPA["React 19 SPA<br/>(Vite build)"]
        Admin["/admin panel<br/>(image + enquiry mgmt)"]
    end

    subgraph Server["🖥️ Web Server &nbsp;·&nbsp; XAMPP / Apache (prod) &nbsp;·&nbsp; Vite proxy (dev)"]
        API["PHP API<br/>(api/*.php)"]
        Uploads["/uploads<br/>(image files)"]
    end

    DB[("🗄️ MySQL<br/>svs_grand<br/>admin_users · site_images<br/>settings · enquiries")]
    SMTP["✉️ SMTP<br/>(enquiry notifications)"]

    SPA -->|"GET /api/content.php<br/>live images + contact"| API
    SPA -->|"POST /api/contact.php<br/>contact form + ENQUIRE popup"| API
    Admin -->|"login · upload · gallery · settings"| API
    SPA -->|"&lt;img src=/uploads/…&gt;"| Uploads

    API -->|"PDO read / write"| DB
    API -->|"save file"| Uploads
    API -->|"send mail (native SMTP)"| SMTP

    classDef store fill:#0E1B33,stroke:#D4AF37,color:#fff;
    classDef svc fill:#081321,stroke:#1976D2,color:#fff;
    class DB,SMTP store;
    class API,Uploads,SPA,Admin svc;
```

**Request flow in a nutshell:**

1. The React SPA loads and calls `GET /api/content.php` to merge **live** images + contact info
   over the defaults in `src/data/site.js`.
2. Visitors submitting the contact form or the navbar **ENQUIRE** popup `POST /api/contact.php`,
   which **saves the enquiry to MySQL** and **emails** the notification address.
3. The **/admin** panel authenticates via a PHP session, then uploads/reorders images (stored in
   `/uploads`, tracked in MySQL) and edits settings — changes appear on the public site live.
4. Everything is **same-origin** (Apache in prod, Vite proxy in dev), so sessions work with no CORS.

## Database (ER diagram)

The `svs_grand` schema has four independent tables (no foreign keys — each is looked up directly
by the API). Defined in [`api/schema.sql`](api/schema.sql).

```mermaid
erDiagram
    admin_users {
        int         id PK "AUTO_INCREMENT"
        varchar     username UK "unique login"
        varchar     password_hash "bcrypt/password_hash()"
        timestamp   created_at
    }

    site_images {
        int         id PK "AUTO_INCREMENT"
        varchar     section "home | facilities | gallery"
        varchar     slot "image key (hero, dining…); NULL for gallery"
        varchar     url "path under /uploads"
        varchar     alt "caption / alt text"
        varchar     category "gallery filter; NULL otherwise"
        int         sort_order "reorder position"
        tinyint     is_active "1 = shown"
        timestamp   created_at
    }

    settings {
        varchar     k PK "key (e.g. notify_email)"
        text        v "value"
    }

    enquiries {
        int         id PK "AUTO_INCREMENT"
        varchar     name
        varchar     phone
        varchar     email
        text        message
        varchar     ip "submitter IP"
        timestamp   created_at
    }
```

**How each table is used**

| Table          | Written by                        | Read by                                    |
| -------------- | --------------------------------- | ------------------------------------------ |
| `admin_users`  | `tools/create_admin.php`          | `auth/login.php` (session gate for /admin) |
| `site_images`  | `images/upload·delete·reorder`    | `images/list.php`, `content.php` (public)  |
| `settings`     | `settings/save.php`               | `settings/get.php`, `content.php`, mailer  |
| `enquiries`    | `contact.php` (form + ENQUIRE)    | `enquiries/list.php` (admin tab)           |

> There are **no relational joins** — `section`/`slot`/`category` on `site_images` and the `k`/`v`
> pairs in `settings` act as logical groupings, so the schema stays simple and fast for a
> content-driven site.

## Run

```bash
npm install       # first time only
npm run dev       # http://localhost:5173  (proxies /api + /uploads to the PHP server)
npm run build     # production build → /dist
npm run preview   # preview the production build
```

> The dynamic features (admin, live images, enquiry email) need the PHP + MySQL backend running.
> Full backend setup is in **[`ADMIN_SETUP.md`](ADMIN_SETUP.md)**. Without it, the site still
> renders using the built-in defaults in `src/data/site.js`.

## Tech

- **React 19 + Vite** — component architecture, route-level code splitting
- **Tailwind CSS** — design tokens in `tailwind.config.js`, theme driven by CSS variables
  (`--c-page/navy/mist/fg`) so a single `data-theme` attribute flips the whole palette
- **Framer Motion** — reveals, page transitions, counters, gallery layout, the enquiry modal
- **GSAP + Lenis** — smooth scrolling + scroll-triggered hero motion (`src/lib/smoothScroll.jsx`)
- **CSS-3D** — perspective / tilt / scroll-linked rotation via `TiltCard` + `ScrollScene`
  (no WebGL; runs smoothly on mobile)
- **Swiper** — gallery carousel + lightbox
- **react-icons** — iconography

> **Note:** `src/components/three/` (HeroScene, ParticleField) and the `three` /
> `@react-three/*` dependencies are **legacy and no longer imported** — the site’s 3D is now
> pure CSS. They can be removed if you want a lighter dependency tree.

## Theme system (dark / light)

- Default is **dark**. The toggle (sun/moon) lives in the navbar and mobile menu; the choice
  persists in `localStorage` and applies with no flash (inline script in `index.html`).
- **Hybrid light mode:** reading sections turn light, while cinematic sections stay dark.
  Any element (or subtree) that must stay dark carries `data-theme="dark"` — this includes the
  hero, photo banners, gallery carousel + tiles, facility photos, the enquiry modal, lightbox,
  loading screen, navbar and the entire admin panel.
- Brand **blue** and **gold** are fixed in both themes (palette locked to the logo).
- Provider: `src/lib/theme.jsx` (`ThemeProvider`, `useTheme`); button: `src/components/ui/ThemeToggle.jsx`.

## Structure

```
src/
  data/site.js            ← ALL default content + the image manifest (edit here)
  lib/
    smoothScroll.jsx      ← Lenis + GSAP provider
    content.jsx           ← ContentProvider: live images/contact from /api, merged over site.js
    enquiry.jsx           ← EnquiryProvider + useEnquiry (the popup enquiry modal)
    theme.jsx             ← ThemeProvider + useTheme (dark/light)
    api.js                ← fetch helpers for the PHP backend
  components/
    layout/               ← Navbar, Footer, Layout
    ui/                   ← Button, Reveal, Counter, SectionTitle, TiltCard, LazyImage,
                            Chapter, Moment, ScrollScene, ThemeToggle, EnquiryModal,
                            Lightbox, Field, PageTransition, Icon
    effects/              ← LoadingScreen, Cursor, ScrollToTop, BackToTop, AmbientBackground
    three/                ← LEGACY / unused (HeroScene, ParticleField)
  sections/home/          ← Hero, Intro, Highlights, Stats, AboutPreview, SignatureMoment,
                            Experiences, LogoShowcase, CTA
  pages/                  ← Home, About, Facilities, Gallery, Contact, NotFound
  admin/                  ← Admin, Login, Dashboard, ImageManager, GalleryManager,
                            Settings, Enquiries
api/                      ← PHP + MySQL backend (see ADMIN_SETUP.md)
```

## Content & assets

Default content lives in **`src/data/site.js`** — but for a live site most of it is managed
through the **admin panel** (images, gallery, notification email), which overrides the defaults.

- **Logo** — `public/SVS_Grand_FV.png` (referenced by `images` in `site.js`).
- **Photos** — the `images` object (hero, building, reception, lobby, suite, dining, banquet,
  parking, ambience…) and the `gallery` array (each item: `src`, `category`, `alt`,
  optional `span: 'tall' | 'wide'`). Upload real photos via **/admin** to override these live.
- **Gallery categories** — `galleryFilters` in `site.js`.
- **Contact / hours / socials / map** — the `contact` object. The Google Map uses an
  `output=embed` URL (`contact.mapEmbed`); the notification email is also editable in the
  admin **Settings** tab.
- **Copy** — highlights, facility showcase, stats etc. are all in the same file.
- **SEO** — titles/description in `index.html`; add `public/og-image.jpg`.

## Notes

- No horizontal scroll (locked via `overflow-x: hidden`).
- Respects `prefers-reduced-motion`.
- Custom cursor is desktop-only; mobile gets the same design, lighter runtime.
- The public contact form and the navbar **ENQUIRE** popup both POST to `/api/contact.php`,
  which saves the enquiry to the database and emails the notification address.
