import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "South Florida Transaction Coordinator | Aylen Montenegro" },
  description:
    "South Florida transaction coordinator serving real estate agents since 2004. Contract-to-close operations, deadline tracking, compliance, and 3,000+ closings of experience.",
  openGraph: {
    title: "South Florida Transaction Coordinator | Aylen Montenegro",
    description:
      "South Florida transaction coordinator serving real estate agents since 2004. Contract-to-close operations, deadline tracking, compliance, and 3,000+ closings of experience.",
    type: "website",
    url: "https://aylenmontenegro.com/tc-services",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "South Florida Transaction Coordinator | Aylen Montenegro",
      },
    ],
  },
  alternates: {
    canonical: "https://aylenmontenegro.com/tc-services",
  },
  twitter: {
    card: "summary_large_image",
    title: "South Florida Transaction Coordinator | Aylen Montenegro",
    description:
      "South Florida transaction coordinator serving real estate agents since 2004. Contract-to-close operations, deadline tracking, compliance, and 3,000+ closings of experience.",
    images: ["/images/og-image.jpg"],
    creator: "@aylenbuilds",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function TcServicesLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": "https://aylenmontenegro.com/tc-services#service",
              "name": "Transaction Coordination Services",
              "description": "Contract-to-close transaction coordination for South Florida real estate agents and teams. Deadline tracking, compliance, documentation, and closing support.",
              "provider": { "@id": "https://aylenmontenegro.com/#person" },
              "areaServed": {
                "@type": "State",
                "name": "Florida",
                "sameAs": "https://www.wikidata.org/wiki/Q812"
              },
              "serviceType": "Transaction Coordination",
              "url": "https://aylenmontenegro.com/tc-services"
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aylenmontenegro.com" },
                { "@type": "ListItem", "position": 2, "name": "TC Services", "item": "https://aylenmontenegro.com/tc-services" }
              ]
            }
          ]
        }) }}
      />
      {children}
    </>
  );
}
