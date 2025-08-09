import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sertap – Tapetes Personalizados | Tapetes para fachada, grama sintética, piso tátil",
  description: "Tapetes personalizados de qualidade em Fortaleza. Durabilidade de 3-4 anos, custo-benefício de ~R$0,20/dia. Atendimento em todo o Ceará. Tapetes para fachada, grama sintética, wind banner, piso tátil e soluções sob medida.",
  keywords: [
    "tapetes personalizados Fortaleza",
    "tapete para fachada de loja Fortaleza", 
    "grama sintética Fortaleza",
    "piso tátil Fortaleza",
    "wind banner Fortaleza",
    "tapetes emborrachados Fortaleza",
    "tapetes para áreas molhadas Fortaleza"
  ],
  authors: [{ name: "Sertap" }],
  creator: "Sertap",
  publisher: "Sertap",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://sertap.com.br"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Sertap – Tapetes Personalizados",
    description: "Tapetes personalizados de qualidade em Fortaleza. Durabilidade de 3-4 anos, custo-benefício de ~R$0,20/dia. Atendimento em todo o Ceará.",
    url: "https://sertap.com.br",
    siteName: "Sertap",
    images: [
      {
        url: "/assets/logo.jpeg",
        width: 1200,
        height: 630,
        alt: "Sertap - Tapetes Personalizados",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sertap – Tapetes Personalizados",
    description: "Tapetes personalizados de qualidade em Fortaleza. Durabilidade de 3-4 anos, custo-benefício de ~R$0,20/dia.",
    images: ["/assets/logo.jpeg"],
  },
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
};

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Sertap",
  "alternateName": "Tapetes Personalizados",
  "description": "Tapetes personalizados de qualidade em Fortaleza. Durabilidade de 3-4 anos, custo-benefício de ~R$0,20/dia. Atendimento em todo o Ceará.",
  "url": "https://sertap.com.br",
  "telephone": "+5585999800850",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Fortaleza",
    "addressRegion": "CE",
    "addressCountry": "BR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": -3.7319,
    "longitude": -38.5267
  },
  "areaServed": {
    "@type": "State",
    "name": "Ceará"
  },
  "identifier": {
    "@type": "PropertyValue",
    "name": "CNPJ",
    "value": "37.640.829/0001-69"
  },
  "sameAs": [
    "https://www.instagram.com/sertap_tapetespersonalizado",
    "https://maps.google.com/?cid=5S2IF9gBpHHHIGz9d"
  ],
  "openingHours": "Mo-Fr 08:00-18:00",
  "priceRange": "$$",
  "currenciesAccepted": "BRL",
  "paymentAccepted": "Cash, Credit Card, Bank Transfer",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Tapetes Personalizados",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Tapetes para fachada de loja"
        }
      },
      {
        "@type": "Offer", 
        "itemOffered": {
          "@type": "Product",
          "name": "Grama sintética"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Wind banner"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Tapetes emborrachados (Rubber Cap)"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Tapetes para áreas molhadas"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": "Piso tátil"
        }
      }
    ]
  }
};
