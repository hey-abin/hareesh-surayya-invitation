import { Cormorant_Garamond, Gilda_Display } from 'next/font/google';
import './globals.css';

const body = Cormorant_Garamond({
  subsets: ['latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-body',
});
const display = Gilda_Display({ subsets: ['latin'], weight: '400', variable: '--font-display' });

export const metadata = {
  title: 'Hareesh & Surayya — Wedding Reception',
  description:
    'We cordially invite you to join the reception of our wedding. Sunday, 24 January 2027, St. Joseph Hall, Amala Nagar, Thrissur.',
  robots: { index: false },
};
export const viewport = { themeColor: '#fcf6ec', viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="locked" suppressHydrationWarning>{children}</body>
    </html>
  );
}
