import { ReferenceHome } from "@/features/reference";
import { siteConfig } from "@/config/site.config";
export default function HomePage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    homeLocation: { "@type": "Place", name: siteConfig.location },
    url: siteConfig.domain ?? undefined,
    sameAs: [siteConfig.linkedInUrl, siteConfig.gitUrl].filter(Boolean),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />
      <ReferenceHome />
    </>
  );
}
