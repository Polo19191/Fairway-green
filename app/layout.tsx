import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Fairway Green Publishing | Books on Personal & Business Branding',
  description: 'Explore short, practical, meaningful books on personal branding, business branding, purpose, recovery, and reinvention by MinNefer Mjayi Mernahkem.',
  openGraph: {
    title: 'Fairway Green Publishing',
    description: 'Books that help people rebrand their life, voice, and business.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-stone-950">
        {children}
      </body>
    </html>
  );
}
