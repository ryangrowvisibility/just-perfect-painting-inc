export default function SchemaJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "PaintingService",
    name: "Just Perfect Painting Inc.",
    description:
      "Tulare-based family painting contractor since 2012. Whole-home interior and exterior repaints, plus cabinet refinishing across Tulare County.",
    url: "https://justperfectpainting.com",
    telephone: "+1-559-786-8346",
    image: "",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2409 N Oaks St",
      addressLocality: "Tulare",
      addressRegion: "CA",
      postalCode: "93274",
      addressCountry: "US",
    },
    founder: [
      {
        "@type": "Person",
        name: "Fernando Poo-Munoz",
        jobTitle: "President",
      },
      {
        "@type": "Person",
        name: "Paloma Poo",
        jobTitle: "Vice President",
      },
    ],
    foundingDate: "2012-04-26",
    areaServed: [
      "Tulare, CA",
      "Visalia, CA",
      "Exeter, CA",
      "Farmersville, CA",
      "Lindsay, CA",
      "Porterville, CA",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      bestRating: "5",
      ratingCount: "5",
    },
    knowsLanguage: ["en", "es"],
    identifier: "CA Corporation #C3471330",
    serviceType: [
      "Interior Painting",
      "Exterior Painting",
      "Kitchen Cabinet Refinishing",
      "Bathroom Cabinet Refinishing",
      "Commercial Painting",
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
