import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoadingLogo from "@/components/LoadingLogo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GreenLine Young Plants | Premium Young Plants & Seedlings Supplier",
  description: "Leading supplier of high-quality young plants, seedlings, and plant starters. Browse our extensive selection of vegetables, flowers, herbs, and ornamental plants for professional growers and nurseries.",
  keywords: [
    "young plants",
    "seedlings",
    "plant starters",
    "nursery supplier",
    "wholesale plants",
    "vegetable plants",
    "flower seedlings",
    "herb plants",
    "ornamental plants",
    "professional growers",
    "plant propagation",
    "greenhouse plants",
    "bedding plants",
    "plug plants"
  ],
  authors: [{ name: "GreenLine Young Plants" }],
  creator: "GreenLine Young Plants",
  publisher: "GreenLine Young Plants",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://greenlineyoungplants.in",
    title: "GreenLine Young Plants | Premium Young Plants & Seedlings Supplier",
    description: "Leading supplier of high-quality young plants, seedlings, and plant starters for professional growers and nurseries.",
    siteName: "GreenLine Young Plants",
  },
  twitter: {
    card: "summary_large_image",
    title: "GreenLine Young Plants | Premium Young Plants & Seedlings Supplier",
    description: "Leading supplier of high-quality young plants, seedlings, and plant starters for professional growers and nurseries.",
  },
  verification: {
    google: "your-google-verification-code-here",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'GreenLine Young Plants',
    url: 'https://greenlineyoungplants.in',
    logo: 'https://greenlineyoungplants.in/logo.png',
    description: 'Leading supplier of high-quality young plants, seedlings, and plant starters for professional growers and nurseries.',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Customer Service',
      availableLanguage: ['en', 'hi']
    },
    sameAs: [
      // Add your social media URLs here
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      reviewCount: '150'
    }
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <LoadingLogo />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
