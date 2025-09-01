import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Analytics from "@/components/Analytics";
import StructuredData from "@/components/StructuredData";
import PageTransition from "@/components/PageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Portal Kampus Politeknik Krakatau",
    template: "%s | Politeknik Krakatau"
  },
  description: "Portal resmi kampus Politeknik Krakatau - Informasi akademik, berita, dan layanan digital terintegrasi. Program studi Teknik Informatika, Sistem Informasi, dan Manajemen Informatika.",
  keywords: ["kampus", "universitas", "teknik informatika", "sistem informasi", "manajemen informatika", "pendidikan tinggi", "PMB", "kuliah"],
  authors: [{ name: "Politeknik Krakatau" }],
  creator: "Politeknik Krakatau",
  publisher: "Politeknik Krakatau",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://polka.ac.id'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Portal Kampus Politeknik Krakatau",
    description: "Portal resmi kampus Politeknik Krakatau - Informasi akademik, berita, dan layanan digital terintegrasi",
    url: "https://polka.ac.id",
    siteName: "Politeknik Krakatau",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Politeknik Krakatau - Kampus Teknologi Informasi Terdepan",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal Kampus Politeknik Krakatau",
    description: "Portal resmi kampus Politeknik Krakatau - Informasi akademik, berita, dan layanan digital terintegrasi",
    images: ["/og-image.jpg"],
    creator: "@polka_ac_id",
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
    google: "your-google-site-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'GA_MEASUREMENT_ID');
          `}
        </Script>
        <StructuredData />
        <PageTransition>
          {children}
        </PageTransition>
        <Analytics />
      </body>
    </html>
  );
}
