import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'RUDRAVYA — Electronics & Robotics Store',
    template: '%s | RUDRAVYA'
  },
  description: 'Buy Arduino, ESP32, sensors, DIY kits, drone & robotics parts in India.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'RUDRAVYA — Electronics & Robotics Store',
    description: 'Arduino, ESP32, sensors, DIY kits & more.',
    url: siteUrl,
    siteName: 'RUDRAVYA',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'en_IN',
    type: 'website'
  },
  robots: { index: true, follow: true },
  twitter: { card: 'summary_large_image', title: 'RUDRAVYA', description: 'Electronics & Robotics Store', images: ['/og-image.png'] },
  icons: { icon: '/favicon.svg' }
};

export const viewport = { themeColor: '#0ea5e9' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="min-h-screen bg-rudravya-gradient/10">
          <Navbar />
          <main className="container py-8">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
