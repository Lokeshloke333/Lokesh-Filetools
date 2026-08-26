import type { Metadata } from "next";
import { siteConfig } from "@/lib/site.config";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Fileinator — All-in-One File Toolkit",
  description: "Learn about Fileinator, an all-in-one online file toolkit for working with PDFs, images, videos, audio, and more. Fast, simple, and easy-to-use file tools.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Fileinator — All-in-One File Toolkit",
    description: "Learn about Fileinator, an all-in-one online file toolkit for working with PDFs, images, videos, audio, and more.",
    url: "/about",
    siteName: "Fileinator",
    type: "website",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Fileinator — All-in-One File Toolkit",
    description: "Learn about Fileinator, an all-in-one online file toolkit for working with PDFs, images, videos, audio, and more.",
    images: ["/og-image.png"],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
