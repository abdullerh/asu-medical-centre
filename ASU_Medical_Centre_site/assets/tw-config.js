/* ------------------------------------------------------------------
   Tailwind configuration (loaded right after the Tailwind CDN script)

   Bootstrap and Tailwind share a few class names (p-4, m-2, gap-3 ...),
   so every Tailwind class on this site carries the prefix  tw-
   e.g.  tw-flex  md:tw-grid  tw-bg-asu-accent
   Bootstrap classes are used as normal (navbar, modal, row, col-*, form-control ...).
------------------------------------------------------------------- */
tailwind.config = {
  prefix: 'tw-',
  corePlugins: {
    preflight: false,   // Bootstrap's "reboot" already does the CSS reset
    container: false,   // Bootstrap's .container is used instead
    visibility: false   // avoids a clash with Bootstrap's .collapse
  },
  theme: {
    // Full list on purpose: from smart watches up to 4K screens
    screens: {
      xs: '360px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
      '4xl': '2560px'
    },
    extend: {
      colors: {
        asu: {
          top: '#50a7f8',     // thin top bar
          accent: '#318ced',  // buttons, active link, underline
          brand: '#0077b5',   // headings and card text
          deep: '#004a72',    // logo and page titles
          link: '#0070ad',
          soft: '#f0f4fa',    // form page background
          ice: '#e3f2fd',     // form field background
          sky: '#a4d5fd',     // stats band
          stone: '#d7d7d6'    // home page background
        }
      },
      fontFamily: { sans: ['Arial', 'Helvetica', 'sans-serif'] },
      keyframes: {
        sosPulse: {
          '0%':   { boxShadow: '0 0 0 0 rgba(220,38,38,.65)' },
          '70%':  { boxShadow: '0 0 0 18px rgba(220,38,38,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(220,38,38,0)' }
        }
      },
      animation: { sos: 'sosPulse 1.8s infinite' }
    }
  },
  plugins: [
    // Tailwind's border utilities need a default border style/colour.
    // (Normally supplied by preflight, which is switched off above.)
    function ({ addBase }) {
      addBase({ '*, ::before, ::after': { borderWidth: '0', borderStyle: 'solid', borderColor: '#e5e7eb' } });
    }
  ]
};
