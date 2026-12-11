import '@/app/globals.css';
import StructuredData from '@/components/StructuredData';
import { cormorant, montserrat } from '@/lib/fonts';
import { DICT, type Lang } from '@/lib/i18n';

/** The html shell, shared by the English and Dutch root layouts. */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className={`${montserrat.variable} ${cormorant.variable} antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-foreground focus:text-background"
        >
          {DICT[lang].skip}
        </a>
        {children}
        <StructuredData lang={lang} />
      </body>
    </html>
  );
}
