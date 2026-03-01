import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Suspense } from "react";
import "./globals.css";
import Analytics from "@/components/Analytics";
import StructuredData from "@/components/StructuredData";
import PageTransition from "@/components/PageTransition";
import { SettingsProvider } from "@/lib/SettingsContext";
import DynamicSEO from "@/components/DynamicSEO";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Politeknik Krakatau - Kampus Vokasi Terdepan",
    template: "%s | Politeknik Krakatau"
  },
  description: "Politeknik Krakatau - Institusi pendidikan vokasi terkemuka di Cilegon, Banten. Program studi Teknik Informatika, Sistem Informasi, dan Manajemen Informatika dengan fasilitas modern dan kurikulum berbasis industri.",
  keywords: ["politeknik krakatau", "kampus cilegon", "teknik informatika", "sistem informasi", "manajemen informatika", "pendidikan vokasi", "pmb online", "kuliah cilegon", "kampus banten"],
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
    title: "Politeknik Krakatau - Kampus Vokasi Terdepan",
    description: "Institusi pendidikan vokasi terkemuka di Cilegon, Banten dengan program studi unggulan dan fasilitas modern.",
    url: "https://polka.ac.id",
    siteName: "Politeknik Krakatau",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Politeknik Krakatau - Kampus Vokasi Terdepan",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Politeknik Krakatau - Kampus Vokasi Terdepan",
    description: "Institusi pendidikan vokasi terkemuka di Cilegon, Banten dengan program studi unggulan.",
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
    <html lang="id" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-navy-50 text-navy-900`}
      >
        {/* Background Pattern */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-pattern-grid opacity-30" />
          <div className="absolute top-0 left-0 w-1/3 h-1/3 bg-gradient-to-br from-navy-200/20 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-1/3 h-1/3 bg-gradient-to-tl from-navy-300/20 to-transparent rounded-full blur-3xl" />
        </div>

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
        
        <SettingsProvider>
          <DynamicSEO />
          <PageTransition>
            <div className="relative z-10">
              {children}
            </div>
          </PageTransition>
        </SettingsProvider>
        
        <Suspense fallback={null}>
          <Analytics />
        </Suspense>
      </body>
    </html>
  );
}
