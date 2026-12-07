import '@fontsource-variable/manrope';
import './styles.css';
import { brand, canIndex, origin } from './site';

export const metadata = {
  ...(origin ? { metadataBase: new URL(origin), alternates: { canonical: '/' } } : {}),
  title: brand.title,
  description: brand.description,
  robots: { index: canIndex, follow: canIndex },
  icons: { icon: '/visuels/icone.png' },
  openGraph: {
    type: 'website',
    locale: 'fr_HT',
    siteName: brand.name,
    title: brand.title,
    description: brand.description,
    ...(origin ? {
      url: '/',
      images: [{ url: '/visuels/partage.jpg', width: 1200, height: 630, alt: brand.name }],
    } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: brand.title,
    description: brand.description,
    ...(origin ? { images: ['/visuels/partage.jpg'] } : {}),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr-HT">
      <body className={brand.id}>{children}</body>
    </html>
  );
}
