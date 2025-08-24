import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: 'IdeaAlchemy - From Idea to AI Prototype in Under a Week',
  description: 'We turn your vision into a working AI-powered MVP—fast, affordable, and complete with the playbook to take it further. Founder-friendly, fixed price, no lock-in.',
  keywords: 'AI prototype, MVP development, startup prototype, idea validation, AI-powered MVP, founder services',
  authors: [{ name: 'IdeaAlchemy' }],
  creator: 'IdeaAlchemy',
  publisher: 'IdeaAlchemy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://ideaalchemy.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'IdeaAlchemy - From Idea to AI Prototype in Under a Week',
    description: 'We turn your vision into a working AI-powered MVP—fast, affordable, and complete with the playbook to take it further.',
    url: 'https://ideaalchemy.com',
    siteName: 'IdeaAlchemy',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'IdeaAlchemy - Transform Ideas Into Gold',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IdeaAlchemy - From Idea to AI Prototype in Under a Week',
    description: 'We turn your vision into a working AI-powered MVP—fast, affordable, and complete with the playbook to take it further.',
    images: ['/twitter-image.jpg'],
    creator: '@ideaalchemy',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'IdeaAlchemy',
              url: 'https://ideaalchemy.com',
              logo: 'https://ideaalchemy.com/logo.png',
              description: 'We help founders go from idea to working AI-powered prototype in under a week.',
              contactPoint: {
                '@type': 'ContactPoint',
                email: 'contact@ideaalchemy.com',
                contactType: 'customer service',
              },
              sameAs: [
                'https://twitter.com/ideaalchemy',
                'https://linkedin.com/company/ideaalchemy',
              ],
            }),
          }}
        />
      </head>
      <body className={`${inter.className} bg-[#0B0B12] text-[#F5F5F7] antialiased`}>
        {children}
      </body>
    </html>
  );
}