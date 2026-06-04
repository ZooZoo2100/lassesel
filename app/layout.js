import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CookieBanner from '@/components/CookieBanner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata = {
  metadataBase: new URL(process.env.NODE_ENV === 'production' ? 'https://lassesel.dk' : 'http://localhost:3000'),
  title: {
    default: 'Lasses EL ApS | Autoriseret elinstallatør i Svendborg',
    template: '%s | Lasses EL ApS',
  },
  description: 'Lasses EL ApS hjælper private og erhverv i Svendborg med elinstallation, belysning, hvidevarer, SolarVenti, tyverialarmer og udlejning.',
  keywords: 'elektriker svendborg, elinstallatør fyn, autoriseret elektriker, belysning, hvidevarer service, tyverialarm, lasses el, sydfyn',
  openGraph: {
    title: 'Lasses EL ApS | Autoriseret elinstallatør i Svendborg',
    description: 'Vi foretager alle former for el-installationer for private og erhverv i Svendborg og omegn.',
    url: 'https://lassesel.dk',
    siteName: 'Lasses EL ApS',
    locale: 'da_DK',
    type: 'website',
  },
  alternates: {
    canonical: '/',
  },
};

// AI SEO: JSON-LD Structured Data for Local Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  "name": "Lasses EL ApS",
  "image": "https://lassesel.dk/images/biler_1920.jpg",
  "url": "https://lassesel.dk",
  "telephone": "+4562222422",
  "email": "info@lasses-el.dk",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Rytterhaven 4",
    "addressLocality": "Svendborg",
    "postalCode": "5700",
    "addressCountry": "DK"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 55.0598,
    "longitude": 10.6068
  },
  "sameAs": [
    "https://www.facebook.com/Elektrikersvendborg/"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="da">
      <body className={inter.variable}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
