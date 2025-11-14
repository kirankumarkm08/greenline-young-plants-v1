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
  title:
    "Greenline Young Plants - Wholesale Trader from Bengaluru, India | Carnation, Poinsettia, Gypsophila, Mandevilla Plants",
  description:
    "Greenline Young Plants, Bengaluru, Karnataka - Established in 2019, we are Wholesale Trader of Carnation Young Plant, Poinsettia Flowering Plant, Gypsophila Young Plant, Mandevilla Flower Plant and Fresh Flowers, Plants & Trees",
  keywords: [
    "Greenline Young Plants",
    "Bengaluru",
    "Karnataka",
    "Carnation Young Plant",
    "Poinsettia Flowering Plant",
    "Gypsophila Young Plant",
    "Mandevilla Flower Plant",
    "Dianthus Barbatus Young plant",
    "Fresh Flowers",
    "Plants & Trees",
    "Wholesale Trader",
    "young plants",
    "seedlings",
    "plant starters",
    "nursery supplier",
    "wholesale plants",
    "flower seedlings",
    "ornamental plants",
    "professional growers",
    "greenhouse plants",
    "kolagondanahalli",
    "kanakapura",
    "maralawadi",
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
    title: "Greenline Young Plants - Wholesale Trader from Bengaluru, India",
    description:
      "Greenline Young Plants, Bengaluru, Karnataka - Established in 2019, we are Wholesale Trader of Carnation Young Plant, Poinsettia Flowering Plant, Gypsophila Young Plant, Mandevilla Flower Plant and Fresh Flowers, Plants & Trees",
    siteName: "Greenline Young Plants",
  },
  twitter: {
    card: "summary_large_image",
    title: "Greenline Young Plants - Wholesale Trader from Bengaluru, India",
    description:
      "Greenline Young Plants, Bengaluru, Karnataka - Wholesale Trader of Carnation Young Plant, Poinsettia Flowering Plant, Gypsophila Young Plant, Mandevilla Flower Plant and Fresh Flowers, Plants & Trees",
  },
  verification: {
    google: "google86d8cace4dc148cc.html",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Greenline Young Plants",
    url: "https://greenlineyoungplants.in",
    logo: "https://greenlineyoungplants.in/logo.png",
    description:
      "Greenline Young Plants, Bengaluru, Karnataka - Established in 2019, we are Wholesale Trader of Carnation Young Plant, Poinsettia Flowering Plant, Gypsophila Young Plant, Mandevilla Flower Plant and Fresh Flowers, Plants & Trees",
    foundingDate: "2019",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      availableLanguage: ["en", "hi"],
    },
    sameAs: [
      // Add your social media URLs here
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      reviewCount: "150",
    },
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
