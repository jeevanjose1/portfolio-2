import type { Metadata } from "next";
import { siteConfig } from "./site.config";

export const homeTitle =
  "Jeevan Jose — Full Stack Developer | React, Next.js, Node.js & Python";

export const homeDescription =
  "Jeevan Jose is a full stack developer in Kerala, India, with four years of experience building web and mobile apps with React, Next.js, Node.js and Python.";

export function makeMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const domain = siteConfig.domain;
  const pageTitle = path === "/" ? title : `${title} | ${siteConfig.name}`;
  const url = domain ? new URL(path, domain).href : undefined;
  const image = domain ? new URL("/share-image", domain).href : undefined;

  return {
    ...(domain ? { metadataBase: new URL(domain) } : {}),
    title: pageTitle,
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    robots: domain
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      title: pageTitle,
      description,
      url,
      locale: "en_IN",
      ...(image
        ? {
            images: [
              {
                url: image,
                width: 1200,
                height: 630,
                alt: "Jeevan Jose, Full Stack Developer in Kerala, India",
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: pageTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
