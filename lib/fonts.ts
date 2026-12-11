import { Cormorant_Garamond } from 'next/font/google';

// one family for the whole site, the same one as the logo
export const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
});
