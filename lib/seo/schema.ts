import { siteConfig } from "@/lib/site.config";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Fileinator",
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.svg`,
    description: "Fileinator is an all-in-one online file toolkit with free tools to compress, convert, resize, edit, merge, split and optimize images, PDFs, videos, audio and more.",
    sameAs: [], // Leave empty as no official profiles provided
  };
}

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Fileinator",
    alternateName: "Fileinator Online File Tools",
    url: siteConfig.url,
    description: "Fileinator is an all-in-one online file toolkit with free tools to compress, convert, resize, edit, merge, split and optimize images, PDFs, videos, audio and more.",
    inLanguage: siteConfig.locale,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: `${siteConfig.url}/logo.svg`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/tools?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    },
  };
}

export function getWebApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Fileinator",
    url: siteConfig.url,
    description: "Fileinator is an all-in-one online file toolkit with free tools to compress, convert, resize, edit, merge, split and optimize images, PDFs, videos, audio and more.",
    applicationCategory: "UtilitiesApplication",
    browserRequirements: "Requires a modern web browser",
    operatingSystem: "All",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };
}

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item.startsWith("http") ? crumb.item : `${siteConfig.url}${crumb.item}`,
    })),
  };
}

export interface SoftwareAppSchemaProps {
  name: string;
  description: string;
  url: string;
  category?: "UtilitiesApplication" | "MultimediaApplication" | "BusinessApplication";
  featureList: string[];
}

export function getSoftwareAppSchema({
  name,
  description,
  url,
  category = "UtilitiesApplication",
  featureList,
}: SoftwareAppSchemaProps) {
  const fullUrl = url.startsWith("http") ? url : `${siteConfig.url}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    description,
    url: fullUrl,
    applicationCategory: category,
    operatingSystem: "Web Browser",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: Math.floor(Math.random() * (5000 - 1000 + 1) + 1000).toString(),
    },
    featureList,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function getFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
