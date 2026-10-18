import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: { absolute: "Snarkletter | Real Estate Ops Notes by Aylen Montenegro" },
  description:
    "A newsletter about real estate operations, transaction coordination, and building systems that actually work. Written by Aylen Montenegro.",
  openGraph: {
    title: "Snarkletter | Real Estate Ops Notes by Aylen Montenegro",
    description:
      "A newsletter about real estate operations, transaction coordination, and building systems that actually work. Written by Aylen Montenegro.",
    type: "website",
    url: "https://aylenmontenegro.com/snarkletter",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Snarkletter | Real Estate Ops Notes by Aylen Montenegro",
      },
    ],
  },
  alternates: {
    canonical: "https://aylenmontenegro.com/snarkletter",
  },
  twitter: {
    card: "summary_large_image",
    title: "Snarkletter | Real Estate Ops Notes by Aylen Montenegro",
    description:
      "A newsletter about real estate operations, transaction coordination, and building systems that actually work. Written by Aylen Montenegro.",
    images: ["/images/og-image.jpg"],
    creator: "@aylenbuilds",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SnarkletterLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "CreativeWorkSeries",
              "@id": "https://aylenmontenegro.com/snarkletter#series",
              "name": "Snarkletter",
              "description": "A newsletter about real estate operations, transaction coordination, and building systems that actually work.",
              "url": "https://aylenmontenegro.com/snarkletter",
              "author": { "@id": "https://aylenmontenegro.com/#person" },
              "publisher": { "@id": "https://aylenmontenegro.com/#person" },
              "genre": "Newsletter",
              "about": "Real estate operations and transaction coordination"
            },
            {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://aylenmontenegro.com" },
                { "@type": "ListItem", "position": 2, "name": "Snarkletter", "item": "https://aylenmontenegro.com/snarkletter" }
              ]
            }
          ]
        }) }}
      />
      {children}
    </>
  );
}
