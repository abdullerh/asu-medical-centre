/* ==================================================================
   ASU Medical Centre - shared layout + helpers
   Requires (loaded before this file): Bootstrap JS bundle, assets/data.js
   Every Tailwind class here uses the  tw-  prefix (see tw-config.js).
================================================================== */

/* ---------- small helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const param = (key) => new URLSearchParams(location.search).get(key);
const deptByName = (name) => DEPARTMENTS.find((d) => d.name === name);
const initials = (name) =>
  name.replace(/^(dr|prof|mal|mr|mrs|ms|matron|nurse)\.?\s+/i, '').split(/\s+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase();
const emailFor = (name) =>
  name.replace(/^(dr|prof|mal|mr|mrs|ms|matron|nurse)\.?\s+/i, '').toLowerCase().split(/\s+/).filter(Boolean).slice(0, 2).join('.') + '@asumedical.com';

/* page width wrapper (fluid on phones, capped on desktops, wider on 1080p+/4K) */
const WRAP = 'tw-mx-auto tw-w-full tw-max-w-[82rem] 3xl:tw-max-w-[100rem] tw-px-4 sm:tw-px-6';

/* shared look for the three form pages (appointment, jobs, collaboration, contact) */
const FORM_LOOK = [
  '[&_.form-label]:tw-font-semibold [&_.form-label]:tw-text-asu-deep [&_.form-label]:tw-mb-1',
  '[&_.form-control]:tw-bg-asu-ice [&_.form-select]:tw-bg-asu-ice',
  '[&_.form-control]:tw-border-[#b3c6e0] [&_.form-select]:tw-border-[#b3c6e0]',
  '[&_.form-control]:tw-rounded [&_.form-select]:tw-rounded',
  '[&_.form-control:focus]:tw-border-asu-accent [&_.form-select:focus]:tw-border-asu-accent',
  '[&_.form-text]:tw-text-slate-500'
].join(' ');

const NAV = [
  ['Home', 'Home.html', 'home'],
  ['About', 'About.html', 'about'],
  ['Services', 'Services.html', 'services'],
  ['Departments', 'Departments.html', 'departments'],
  ['Top Staff', 'Staff.html', 'staff'],
  ['Careers', 'Jobs.html', 'careers'],
  ['Contact', 'Contact.html', 'contact']
];

/* ---------- header ---------- */
function headerHTML() {
  const active = document.body.dataset.page || '';
  const links = NAV.map(([label, href, key]) => {
    const on = key === active;
    return `<li><a href="${href}" ${on ? 'aria-current="page"' : ''}
      class="tw-relative tw-block tw-py-3 xl:tw-py-8 tw-no-underline tw-text-lg 2xl:tw-text-xl tw-transition-colors
      ${on ? 'tw-text-asu-accent tw-font-bold' : 'tw-text-[#222]'} hover:tw-text-asu-accent
      after:tw-hidden xl:after:tw-block after:tw-content-[''] after:tw-absolute after:tw-left-0 after:tw-bottom-0 after:tw-h-1 after:tw-w-full after:tw-bg-asu-accent
      after:tw-origin-left after:tw-transition-transform ${on ? 'after:tw-scale-x-100' : 'after:tw-scale-x-0'} hover:after:tw-scale-x-100">${label}</a></li>`;
  }).join('');

  const social = (href, icon, title) =>
    `<a href="${href}" target="_blank" rel="noopener" title="${title}" aria-label="${title}" class="tw-text-[#333] tw-text-lg xl:tw-text-xl tw-no-underline tw-transition-colors hover:tw-text-asu-brand"><i class="${icon}"></i></a>`;

  return `
  <header class="tw-sticky tw-top-0 tw-z-[1030] tw-shadow-md">
    <div class="tw-bg-asu-top tw-text-[#333]">
      <div class="tw-flex tw-items-center tw-justify-between tw-gap-2 tw-px-3 sm:tw-px-6 xl:tw-px-10 tw-py-1.5 xl:tw-py-2 tw-text-[13px] sm:tw-text-sm xl:tw-text-base">
        <div class="tw-flex tw-items-center tw-gap-x-6 tw-min-w-0">
          <a href="mailto:${SITE.email}" class="tw-hidden lg:tw-inline-flex tw-items-center tw-gap-2 tw-text-[#333] tw-no-underline hover:tw-text-white">
            <i class="fas fa-envelope"></i> ${SITE.email}
          </a>
          <a href="tel:${SITE.phone}" class="tw-inline-flex tw-items-center tw-gap-2 tw-text-[#333] tw-no-underline hover:tw-text-white" aria-label="Call ${SITE.phoneDisplay}">
            <i class="fas fa-phone"></i><span class="tw-hidden xs:tw-inline">${SITE.phoneDisplay}</span>
          </a>
        </div>
        <div class="tw-flex tw-items-center tw-gap-3 sm:tw-gap-4">
          <div class="tw-hidden md:tw-flex tw-items-center tw-gap-4">
            ${social(SITE.social.linkedin, 'fab fa-linkedin', 'LinkedIn')}
            ${social(SITE.social.instagram, 'fab fa-instagram', 'Instagram')}
            ${social(SITE.social.x, 'fab fa-x-twitter', 'X')}
            ${social('mailto:' + SITE.email, 'fas fa-envelope', 'Email')}
          </div>
          <button type="button" data-bs-toggle="modal" data-bs-target="#emergencyModal"
            class="tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-border-0 tw-bg-red-600 tw-px-3 tw-py-1 tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-red-700"
            aria-label="Emergency - call an ambulance">
            <i class="fa-solid fa-truck-medical"></i><span class="tw-hidden xs:tw-inline">Emergency</span>
          </button>
        </div>
      </div>
    </div>

    <nav class="navbar navbar-expand-xl tw-bg-white tw-px-3 sm:tw-px-6 xl:tw-px-10 tw-py-1 xl:tw-py-0 xl:tw-min-h-[5.5rem]" aria-label="Main navigation">
      <a class="navbar-brand tw-m-0 tw-mr-4 xl:tw-mr-12 tw-whitespace-normal tw-leading-tight tw-text-base xs:tw-text-xl sm:tw-text-2xl xl:tw-text-[1.75rem] tw-font-bold tw-text-asu-deep tw-tracking-wider tw-no-underline" href="Home.html">ASU Medical Centre</a>
      <button class="navbar-toggler tw-ml-auto" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav me-auto tw-gap-x-8 2xl:tw-gap-x-12 tw-pt-2 xl:tw-pt-0">${links}</ul>
        <a href="Appointment.html"
          class="tw-my-3 xl:tw-my-0 tw-inline-flex tw-items-center tw-justify-center tw-rounded-full tw-bg-asu-accent tw-px-6 tw-py-3 tw-text-base xl:tw-text-lg tw-text-white tw-no-underline
          tw-shadow-[0_4px_16px_rgba(80,167,248,.18)] tw-transition-colors hover:tw-bg-white hover:tw-text-asu-accent hover:tw-ring-2 hover:tw-ring-asu-accent">
          Make an Appointment
        </a>
      </div>
    </nav>
  </header>`;
}

/* ---------- footer ---------- */
function footerHTML() {
  const li = (href, text) => `<li class="tw-mb-2"><a href="${href}" class="tw-text-white/80 tw-no-underline hover:tw-text-white hover:tw-underline">${text}</a></li>`;
  const deptLinks = DEPARTMENTS.slice(0, 6).map((d) => li('Departments.html#' + d.id, esc(d.name))).join('');
  return `
  <footer class="tw-mt-16 tw-bg-asu-deep tw-text-white/90">
    <div class="${WRAP} tw-py-12">
      <div class="row g-4">
        <div class="col-12 col-md-6 col-xl-4">
          <h2 class="tw-text-2xl tw-font-bold tw-text-white">${SITE.name}</h2>
          <p class="tw-text-white/80 tw-mb-4">${SITE.tagline}. Compassionate, affordable and advanced healthcare for Zaria and the wider Kaduna State community.</p>
          <a href="Appointment.html" class="tw-inline-flex tw-rounded-full tw-bg-asu-accent tw-px-5 tw-py-2.5 tw-font-semibold tw-text-white tw-no-underline hover:tw-bg-white hover:tw-text-asu-deep">Make an Appointment</a>
        </div>
        <div class="col-6 col-md-3 col-xl-2 tw-hidden sm:tw-block">
          <h3 class="tw-text-lg tw-font-semibold tw-text-white tw-mb-3">Quick links</h3>
          <ul class="tw-list-none tw-p-0 tw-m-0">
            ${NAV.map(([l, h]) => li(h, l)).join('')}
            ${li('Collaborations.html', 'Research Collaboration')}
          </ul>
        </div>
        <div class="col-6 col-md-3 col-xl-2 tw-hidden sm:tw-block">
          <h3 class="tw-text-lg tw-font-semibold tw-text-white tw-mb-3">Departments</h3>
          <ul class="tw-list-none tw-p-0 tw-m-0">${deptLinks}${li('Departments.html', 'View all (' + DEPARTMENTS.length + ') &rarr;')}</ul>
        </div>
        <div class="col-12 col-md-6 col-xl-4">
          <h3 class="tw-text-lg tw-font-semibold tw-text-white tw-mb-3">Contact us</h3>
          <p class="tw-mb-2 tw-break-words"><i class="fas fa-location-dot tw-w-5 tw-text-asu-top"></i> ${SITE.location}</p>
          <p class="tw-mb-2 tw-break-words"><i class="fas fa-phone tw-w-5 tw-text-asu-top"></i> <a href="tel:${SITE.phone}" class="tw-text-white tw-no-underline hover:tw-underline">${SITE.phoneDisplay}</a></p>
          <p class="tw-mb-4 tw-break-all"><i class="fas fa-envelope tw-w-5 tw-text-asu-top"></i> <a href="mailto:${SITE.email}" class="tw-text-white tw-no-underline hover:tw-underline">${SITE.email}</a></p>
          <div class="tw-rounded-xl tw-bg-red-600 tw-p-4 tw-text-white">
            <p class="tw-mb-1 tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wide"><i class="fa-solid fa-truck-medical"></i> Ambulance / emergency</p>
            <a href="tel:${SITE.ambulancePhone}" class="tw-text-xl tw-font-bold tw-text-white tw-no-underline hover:tw-underline">${SITE.ambulanceDisplay}</a>
          </div>
        </div>
      </div>
    </div>
    <div class="tw-border-t tw-border-white/20">
      <div class="${WRAP} tw-py-4 tw-text-center tw-text-sm tw-text-white/70">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</div>
    </div>
  </footer>`;
}

/* ---------- emergency: floating button + ambulance modal ---------- */
function emergencyHTML() {
  return `
  <button type="button" data-bs-toggle="modal" data-bs-target="#emergencyModal" aria-label="Emergency - call an ambulance"
    class="tw-fixed tw-z-[1040] tw-bottom-[max(.75rem,env(safe-area-inset-bottom))] tw-right-[max(.75rem,env(safe-area-inset-right))] sm:tw-bottom-6 sm:tw-right-6 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-full tw-border-0
    tw-bg-red-600 tw-text-white tw-font-bold tw-shadow-xl tw-animate-sos motion-reduce:tw-animate-none hover:tw-bg-red-700 tw-transition-colors
    tw-h-12 tw-w-12 xs:tw-h-auto xs:tw-w-auto xs:tw-px-5 xs:tw-py-3">
    <i class="fa-solid fa-truck-medical tw-text-lg"></i><span class="tw-hidden xs:tw-inline">Emergency</span>
  </button>

  <div class="modal fade" id="emergencyModal" tabindex="-1" aria-labelledby="emergencyTitle" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable tw-m-2 xs:tw-mx-auto">
      <div class="modal-content tw-overflow-hidden tw-rounded-2xl tw-border-0">
        <div class="tw-flex tw-items-center tw-justify-between tw-gap-3 tw-bg-red-600 tw-px-4 tw-py-3 tw-text-white">
          <h2 id="emergencyTitle" class="tw-m-0 tw-flex tw-items-center tw-gap-2 tw-text-lg sm:tw-text-xl tw-font-bold"><i class="fa-solid fa-truck-medical"></i> Emergency</h2>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body tw-p-4 sm:tw-p-6">
          <p class="tw-mb-3 tw-font-semibold tw-text-slate-800">Is someone in danger? Call now. Do not fill in a form.</p>

          <a href="tel:${SITE.ambulancePhone}"
            class="tw-mb-3 tw-flex tw-flex-col tw-items-center tw-justify-center tw-rounded-xl tw-bg-red-600 tw-px-3 tw-py-4 tw-text-center tw-text-white tw-no-underline tw-transition-colors hover:tw-bg-red-700">
            <span class="tw-text-sm tw-font-semibold tw-uppercase tw-tracking-wide"><i class="fa-solid fa-phone-volume"></i> Call our ambulance</span>
            <span class="tw-break-all tw-text-2xl sm:tw-text-3xl tw-font-extrabold">${SITE.ambulanceDisplay}</span>
          </a>

          <a href="tel:${SITE.nationalEmergency}"
            class="tw-mb-3 tw-flex tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-border-2 tw-border-red-600 tw-px-3 tw-py-3 tw-font-bold tw-text-red-700 tw-no-underline tw-transition-colors hover:tw-bg-red-50">
            <i class="fa-solid fa-phone"></i> National emergency: ${SITE.nationalEmergency}
          </a>

          <button type="button" id="shareLocationBtn"
            class="tw-mb-2 tw-flex tw-w-full tw-items-center tw-justify-center tw-gap-2 tw-rounded-xl tw-border-0 tw-bg-asu-ice tw-px-3 tw-py-3 tw-font-semibold tw-text-asu-deep tw-transition-colors hover:tw-bg-asu-sky">
            <i class="fa-solid fa-location-crosshairs"></i> Text my location to the ambulance line
          </button>
          <p id="locationMsg" class="tw-mb-3 tw-min-h-[1.25rem] tw-text-sm tw-text-slate-600" role="status" aria-live="polite"></p>

          <h3 class="tw-mb-2 tw-text-base tw-font-bold tw-text-asu-deep">While you wait</h3>
          <ul class="tw-mb-0 tw-list-disc tw-pl-5 tw-text-sm tw-text-slate-700">
            <li>Give your exact location and a nearby landmark.</li>
            <li>Stay with the patient and keep them calm and still.</li>
            <li>Press firmly on any heavy bleeding with a clean cloth.</li>
            <li>Do not give food or drink. Keep the road and gate clear for the crew.</li>
            <li>Keep your phone free so the crew can call you back.</li>
          </ul>
        </div>
      </div>
    </div>
  </div>`;
}

function initEmergency() {
  const btn = document.getElementById('shareLocationBtn');
  const msg = document.getElementById('locationMsg');
  if (!btn) return;
  btn.addEventListener('click', () => {
    if (!navigator.geolocation) { msg.textContent = 'Location is not available on this device. Please tell the operator your address and a landmark.'; return; }
    msg.textContent = 'Finding your location...';
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const link = `https://www.google.com/maps?q=${latitude.toFixed(6)},${longitude.toFixed(6)}`;
        const text = `EMERGENCY - I need an ambulance. My location: ${link}`;
        msg.textContent = 'Opening your messaging app...';
        window.location.href = `sms:${SITE.ambulancePhone}?&body=${encodeURIComponent(text)}`;
      },
      () => { msg.textContent = 'We could not get your location. Please call and tell the operator your address and a landmark.'; },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  });
}

/* ---------- reusable page pieces ---------- */
function pageTitleHTML(title, text) {
  return `
  <div class="tw-text-center tw-px-4 tw-pt-10 sm:tw-pt-14 tw-pb-6">
    <h1 class="tw-m-0 tw-text-2xl xs:tw-text-3xl sm:tw-text-4xl xl:tw-text-5xl tw-font-normal tw-text-asu-deep">${title}</h1>
    <div class="tw-relative tw-mx-auto tw-mt-4 tw-h-1.5 tw-w-[7.5rem] tw-rounded-sm tw-bg-black" aria-hidden="true">
      <span class="tw-absolute tw-left-1/2 -tw-top-[3px] tw-h-2.5 tw-w-[3.75rem] -tw-translate-x-1/2 tw-rounded-md tw-bg-asu-accent"></span>
    </div>
    ${text ? `<p class="tw-mx-auto tw-mt-6 tw-mb-0 tw-max-w-3xl tw-text-base sm:tw-text-lg xl:tw-text-xl tw-text-asu-deep">${text}</p>` : ''}
  </div>`;
}

/* one service card = one department (Services page + Home page) */
function serviceCardHTML(d) {
  const cta = d.cta || { label: 'Book an appointment', href: 'Appointment.html?department=' + encodeURIComponent(d.name) };
  return `
  <article id="${d.id}" class="tw-group tw-scroll-mt-40 tw-flex tw-w-full sm:tw-w-[18.75rem] tw-flex-col tw-items-center tw-rounded-[10px] tw-bg-[#fffcfc] tw-p-5 tw-text-center
    tw-shadow-[0_4px_8px_rgba(0,0,0,.1)] tw-transition-colors tw-duration-300 hover:tw-bg-asu-deep">
    <span class="tw-mb-3 tw-flex tw-h-16 tw-w-16 tw-items-center tw-justify-center tw-rounded-full tw-bg-asu-ice tw-text-3xl tw-text-asu-deep tw-transition-colors group-hover:tw-bg-white/15 group-hover:tw-text-white"><i class="fa-solid ${d.icon}"></i></span>
    <h2 class="tw-mb-2 tw-text-xl tw-font-bold tw-text-asu-deep group-hover:tw-text-white">${esc(d.service)}</h2>
    <p class="tw-mb-3 tw-text-[15px] tw-text-asu-deep group-hover:tw-text-white">${esc(d.blurb)}</p>
    <a href="Departments.html#${d.id}" class="tw-mb-4 tw-inline-block tw-rounded-full tw-bg-asu-ice tw-px-3 tw-py-1 tw-text-xs tw-font-semibold tw-text-asu-deep tw-no-underline group-hover:tw-bg-white/15 group-hover:tw-text-white">
      <i class="fa-solid fa-hospital"></i> ${esc(d.name)}
    </a>
    <a href="${cta.href}" class="tw-mt-auto tw-font-bold tw-text-asu-link tw-no-underline group-hover:tw-text-white hover:tw-underline">${cta.label} &rarr;</a>
  </article>`;
}

const STAFF_BADGE = { Doctor: 'Doctor', Nurse: 'Nurse', 'Lab Scientist': 'Lab Scientist', Professor: 'Professor' };
const AVATAR_COLORS = ['#318ced', '#0077b5', '#0f766e', '#7c3aed', '#db2777', '#d97706', '#4f46e5', '#0891b2'];

function staffCardHTML(s, i = 0) {
  const avatar = s.photo
    ? `<img src="assets/img/staff/${s.photo}" alt="${esc(s.name)}" loading="lazy" class="tw-mx-auto tw-mb-4 tw-h-[5.625rem] tw-w-[5.625rem] tw-rounded-full tw-border-[3px] tw-border-[#e0e0e0] tw-bg-[#eee] tw-object-cover">`
    : `<div class="tw-mx-auto tw-mb-4 tw-flex tw-h-[5.625rem] tw-w-[5.625rem] tw-items-center tw-justify-center tw-rounded-full tw-border-[3px] tw-border-[#e0e0e0] tw-text-2xl tw-font-bold tw-text-white tw-bg-[${AVATAR_COLORS[i % AVATAR_COLORS.length]}]" role="img" aria-label="${esc(s.name)}">${initials(s.name)}</div>`;
  const slug = s.name.toLowerCase().replace(/[^a-z]+/g, '');
  const sIcon = 'tw-text-xl tw-text-[#3a7bd5] tw-no-underline tw-transition-colors hover:tw-text-[#1e4a7b]';
  return `
  <article data-group="${esc(s.group)}" data-search="${esc((s.name + ' ' + s.rank + ' ' + s.department + ' ' + (s.focus || '') + ' ' + s.group).toLowerCase())}"
    class="staff-card tw-relative tw-rounded-2xl tw-bg-white tw-p-6 tw-text-center tw-shadow-[0_2px_12px_rgba(0,0,0,.08)] tw-transition tw-duration-200 hover:-tw-translate-y-2.5 hover:tw-scale-[1.03] hover:tw-shadow-[0_8px_24px_rgba(0,0,0,.15)]">
    <span class="tw-mb-3 tw-inline-block tw-rounded-full tw-bg-asu-ice tw-px-2.5 tw-py-0.5 tw-text-[11px] tw-font-bold tw-uppercase tw-tracking-wider tw-text-asu-brand">${STAFF_BADGE[s.group]}</span>
    ${avatar}
    <div class="tw-mb-1.5 tw-text-[1.2em] tw-font-semibold tw-text-slate-900">${esc(s.name)}</div>
    <div class="tw-mb-1 tw-text-[#3a7bd5]">${esc(s.rank)}</div>
    <div class="tw-mb-3 tw-text-[.95em] tw-text-[#666]">${esc(s.department)}${s.focus ? ' &middot; ' + esc(s.focus) : ''}</div>
    <div class="tw-mt-2 tw-flex tw-justify-center tw-gap-4">
      <a href="#" class="${sIcon}" title="LinkedIn" aria-label="LinkedIn"><i class="fab fa-linkedin"></i></a>
      <a href="#" class="${sIcon}" title="Instagram" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
      <a href="mailto:${emailFor(s.name)}" class="${sIcon}" title="Email" aria-label="Email ${esc(s.name)}"><i class="fas fa-envelope"></i></a>
      <a href="#" class="${sIcon}" title="Facebook" aria-label="Facebook"><i class="fab fa-facebook"></i></a>
    </div>
  </article>`;
}

/* fill a <select> with the master department list */
function fillDepartmentSelect(select, { withSupport = false, placeholder = 'Select Department' } = {}) {
  select.innerHTML =
    `<option value="">${placeholder}</option>` +
    DEPARTMENTS.map((d) => `<option>${esc(d.name)}</option>`).join('') +
    (withSupport ? `<optgroup label="Support &amp; administration">${SUPPORT_UNITS.map((u) => `<option>${esc(u)}</option>`).join('')}</optgroup>` : '');
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('tw-font-sans', 'tw-overflow-x-hidden', '[overflow-wrap:anywhere]');
  document.body.insertAdjacentHTML('afterbegin', headerHTML());
  document.body.insertAdjacentHTML('beforeend', footerHTML() + emergencyHTML());
  document.querySelectorAll('[data-page-title]').forEach((el) => {
    el.innerHTML = pageTitleHTML(el.dataset.pageTitle, el.dataset.text || '');
  });
  document.querySelectorAll('form[data-asu-form]').forEach((f) => f.classList.add(...FORM_LOOK.split(' ')));
  document.querySelectorAll('[data-ambulance-number]').forEach((e) => (e.textContent = SITE.ambulanceDisplay));
  document.querySelectorAll('[data-call-ambulance]').forEach((e) => (e.href = 'tel:' + SITE.ambulancePhone));
  initEmergency();
});
