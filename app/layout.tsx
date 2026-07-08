import type {Metadata} from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'AllJobAssam - Latest Govt Jobs, Admit Cards & Results',
  description: "Assam's leading education and employment news portal providing the latest Government Jobs, Private Jobs, Admit Cards, Results, and Educational Updates.",
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-slate-50 text-slate-900 antialiased selection:bg-blue-100 selection:text-blue-900 suppressHydrationWarning">
        {children}
      </body>
    </html>
  );
}
