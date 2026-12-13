import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { amenities, hotel } from "@/data/hotel";
import { breadcrumbLabel, resolveSeo } from "@/lib/seo";

type JsonLd = Record<string, unknown> | Record<string, unknown>[];

function absoluteUrl(pathname: string) {
  const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  return `${window.location.origin}${clean}`;
}

function buildJsonLd(pathname: string, url: string): JsonLd[] {
  const breadcrumbs: JsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: hotel.name, item: url },
      {
        "@type": "ListItem",
        position: 2,
        name: breadcrumbLabel(pathname),
        item: url,
      },
    ],
  };

  if (pathname !== "/" && pathname !== "/visit") {
    return [breadcrumbs];
  }

  const hotelSchema: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotel.name,
    url,
    telephone: hotel.phone.tel,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${hotel.address.street}, ${hotel.address.city}`,
      addressLocality: hotel.address.city,
      addressRegion: hotel.address.region,
      postalCode: hotel.address.postalCode,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: String(hotel.coordinates.latitude),
      longitude: String(hotel.coordinates.longitude),
    },
    starRating: { "@type": "Rating", ratingValue: "4" },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(hotel.rating.score),
      reviewCount: String(hotel.rating.reviewCount),
    },
    amenityFeature: amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity.label,
    })),
    checkinTime: "16:00",
    checkoutTime: "12:00",
  };

  return [hotelSchema, breadcrumbs];
}

function setMeta(attribute: "name" | "property", key: string, value: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", value);
}

function setCanonical(url: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

export function SeoManager() {
  const { pathname } = useLocation();
  const seo = useMemo(() => resolveSeo(pathname), [pathname]);

  useEffect(() => {
    const url = absoluteUrl(pathname);
    const image = `${window.location.origin}/og-image.png`;

    document.title = seo.title;
    setMeta("name", "description", seo.description);
    setMeta("name", "keywords", seo.keywords.join(", "));
    setMeta("property", "og:title", seo.title);
    setMeta("property", "og:description", seo.description);
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:title", seo.title);
    setMeta("name", "twitter:description", seo.description);
    setMeta("name", "twitter:image", image);
    setCanonical(url);

    document.getElementById("jsonld-hotel")?.remove();
    const jsonLd = buildJsonLd(pathname, url);
    jsonLd.forEach((schema, index) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = index === 0 ? "jsonld-hotel" : `jsonld-breadcrumb-${index}`;
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    });
  }, [pathname, seo]);

  return null;
}
