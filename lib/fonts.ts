import { Cormorant_Garamond, Montserrat } from 'next/font/google';

// the site's text face
export const montserrat = Montserrat({
  variable: '--font-montserrat',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
});

// only used by the logo
export const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
});
