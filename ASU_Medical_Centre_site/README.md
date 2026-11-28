# ASU Medical Centre website

Open `Home.html` in a browser (needs internet for the Bootstrap, Tailwind and Font Awesome CDNs).

## Where to edit things
- `assets/data.js` : phone/email, **ambulance number** (`SITE.ambulancePhone`), the master list of
  departments (feeds Services, Departments, appointment form, job form, footer) and the staff list.
- `assets/site.js` : header, footer, emergency button + ambulance popup (shared by every page).
- `assets/tw-config.js` : Tailwind colours and breakpoints. Tailwind classes all start with `tw-`.

## Notes
- The forms (appointment, jobs, collaboration, contact) do not send anywhere yet; they only show a success message.
- About page video: add `hospital1.mp4` / `hospital2.webm` next to the HTML files (they were not in the zip).
- The Tailwind CDN is fine for development; for a live site, compile Tailwind to a static CSS file.
