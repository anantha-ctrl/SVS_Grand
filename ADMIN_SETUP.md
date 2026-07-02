# SVS Grand — Admin Panel & Backend Setup

The public site is a React (Vite) app. The **admin panel**, **live image management**, and
**contact / enquiry email** are powered by a small **PHP + MySQL** backend under `api/`.

---

## 1. Database (MySQL / Workbench)

1. Open **MySQL Workbench** → connect to your server.
2. **File ▸ Open SQL Script** → select `api/schema.sql` → run it (⚡).
   This creates the `svs_grand` database and its tables (`admins`, `images`, `settings`, `enquiries`).

## 2. Backend config

1. Copy `api/config.sample.php` → `api/config.php` (already done for local dev).
2. Edit `api/config.php`:
   - **`db`** → your MySQL host / name / **user** / **password**.
   - **`smtp`** → your mail account. For Gmail: turn on 2-Step Verification, create an
     **App Password**, and use the 16-character password as `pass` (spaces are stripped
     automatically, so pasting `xxxx xxxx xxxx xxxx` is fine).
   - **`notify_email`** → where enquiries should land (also editable later in the admin **Settings** tab).
   - **`app.upload_url`** → keep `/uploads` unless you deploy inside a subfolder.

> `config.php` holds secrets (DB password, SMTP app password) and is **git-ignored** — never commit it.

## 3. Mailer

Email uses a **built-in native SMTP client** (`api/lib/smtp.php`, AUTH LOGIN + STARTTLS) —
**no Composer/PHPMailer required**. Just fill in the `smtp` block in `config.php` and it works.

> Optional: if you'd rather use PHPMailer, run `composer require phpmailer/phpmailer` in `api/`
> — `api/lib/mailer.php` will use it if present. This is not needed for the default setup.

## 4. Create the first admin user

Start the backend (see below), then visit **once**:

```
http://localhost:8010/api/tools/create_admin.php?u=admin&p=YourStrongPassword
```

Then **delete `api/tools/create_admin.php`** (it refuses to run once an admin exists, but delete it anyway).

---

## Running it

### Development (two servers)

```bash
# Terminal 1 — PHP backend (serves /api and /uploads)
php -S localhost:8010 -t "."

# Terminal 2 — React dev site (proxies /api + /uploads to :8010)
npm run dev
```

Open the site at **http://localhost:5173** and the admin at **http://localhost:5173/admin**.

> If `php` isn't on your PATH, use the XAMPP one, e.g.
> `"/d/xampp/php/php.exe" -S localhost:8010 -t "."`

**To stop the servers** (Windows / PowerShell) — find and kill the two listeners:

```powershell
Get-NetTCPConnection -State Listen | Where-Object { $_.LocalPort -in 8010,5173 } |
  ForEach-Object { Stop-Process -Id $_.OwningProcess -Force }
```

### Production (XAMPP / Apache)

```bash
npm run build          # outputs to dist/
```

Deploy so that, under one web root, you have:

```
index.html + assets/     (contents of dist/)
api/                      (the PHP backend, incl. config.php)
uploads/                  (writable by the web server)
.htaccess                 (comes from dist/, already included)
```

Apache serves the SPA, `/api/*` runs PHP, and `/uploads/*` serves images — all same-origin, so
admin login sessions work without any CORS setup.

---

## Using the admin

Go to `/admin`, log in, and use the tabs:

- **Home** — replace the hero / building / interior photos.
- **Facilities** — one photo per facility (Rooms, Dining, Lobby, Events, Parking, Comfort).
- **Gallery** — add / delete images, set caption + category, reorder with ▲▼.
- **Enquiries** — view messages submitted through the site (contact page + ENQUIRE popup).
- **Settings** — change the enquiry notification email.

Uploads save to `/uploads` and appear on the public site almost immediately (short cache).
Every slot left untouched uses the built-in default image, so the site always looks complete.

## Contact / enquiry form

Both the **Contact page** form and the navbar **ENQUIRE** popup POST to `POST /api/contact.php`,
which validates the fields, stores the enquiry in the `enquiries` table, and emails `notify_email`
via the native SMTP client. The visitor sees a success or a friendly error message.
**Enquiries are saved even if the email step fails**, so nothing is lost.

## API endpoints

```
auth/login.php  auth/logout.php  auth/me.php     ← admin session
images/list.php  images/upload.php  images/delete.php  images/reorder.php
settings/get.php  settings/save.php
enquiries/list.php
content.php      ← public: merged images + contact for the live site
contact.php      ← public: submit an enquiry (saves + emails)
```

## Notes / TODO for the client

- Set real **address / phone / email / WhatsApp / map** in `src/data/site.js`.
- Fill **SMTP credentials** and **`notify_email`** in `api/config.php` for email to send.
- Upload the real **hero / building** and **interior / facility / gallery** photos via the admin panel.
- Change the default admin password from whatever you set in step 4.
