import type { Metadata } from 'next';
import { Big_Shoulders, Public_Sans } from 'next/font/google';
import './globals.css';

const bigShoulders = Big_Shoulders({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-big-shoulders',
  display: 'swap',
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-public-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Angan & Arch — Interior Design Studio',
  description:
    'Interior design studio creating calm, functional homes, kitchens, and workspaces crafted for real living.',
  openGraph: {
    title: 'Angan & Arch — Interior Design Studio',
    description:
      'Interior design studio creating calm, functional homes, kitchens, and workspaces crafted for real living.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Angan & Arch — Interior Design Studio',
    description:
      'Interior design studio creating calm, functional homes, kitchens, and workspaces crafted for real living.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${publicSans.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-white text-[#151515] font-sans antialiased selection:bg-[#151515] selection:text-white overflow-x-clip"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
