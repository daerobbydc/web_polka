export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": "Politeknik Krakatau",
    "alternateName": "Politeknik Teknologi Informasi",
    "description": "Perguruan tinggi terkemuka yang unggul dalam bidang teknologi informasi dengan program studi Teknik Informatika, Sistem Informasi, dan Manajemen Informatika",
    "url": "https://polka.ac.id",
    "logo": "https://polka.ac.id/logo.png",
    "sameAs": [
      "https://facebook.com/polka.ac.id",
      "https://twitter.com/polka_ac_id",
      "https://instagram.com/polka.ac.id",
      "https://linkedin.com/company/polka-ac-id"
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Jl. Teknologi Informasi No. 123",
      "addressLocality": "Jakarta Selatan",
      "addressRegion": "DKI Jakarta",
      "postalCode": "12345",
      "addressCountry": "ID"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+62-21-1234-5678",
      "contactType": "customer service",
      "availableLanguage": "Indonesian"
    },
    "educationalCredentialAwarded": [
      "Sarjana Terapan Teknik Informatika",
      "Sarjana Terapan Sistem Informasi",
      "Sarjana Terapan Manajemen Informatika"
    ],
    "hasEducationalUse": "Higher Education",
    "knowsAbout": [
      "Teknik Informatika",
      "Sistem Informasi",
      "Manajemen Informatika",
      "Artificial Intelligence",
      "Machine Learning",
      "Data Science",
      "Software Engineering"
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Politeknik Krakatau",
    "url": "https://polka.ac.id",
    "description": "Portal resmi kampus Politeknik Krakatau - Informasi akademik, berita, dan layanan digital terintegrasi",
    "publisher": {
      "@type": "EducationalOrganization",
      "name": "Politeknik Krakatau"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://polka.ac.id/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
    </>
  );
}