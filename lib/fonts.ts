import localFont from 'next/font/local';

// Fonts live in the repo (app/fonts) so builds never depend on a Google Fonts download.

// The site's text face: Montserrat, variable weight 300-500, plus light italic for the quote.
export const montserrat = localFont({
  variable: '--font-montserrat',
  src: [
    { path: '../app/fonts/montserrat-latin.woff2', weight: '300 500', style: 'normal' },
    { path: '../app/fonts/montserrat-italic-latin.woff2', weight: '300', style: 'italic' },
  ],
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
});

// Only used by the logo.
export const cormorant = localFont({
  variable: '--font-cormorant',
  src: [{ path: '../app/fonts/cormorant-garamond-400-latin.woff2', weight: '400', style: 'normal' }],
  display: 'swap',
  fallback: ['Georgia', 'serif'],
});
