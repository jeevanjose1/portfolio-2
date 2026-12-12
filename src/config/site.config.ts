export type PortfolioImage = {
  src: string;
  alt: string;
};

type PersonalPhoto = {
  src: string | null;
  illustration: PortfolioImage;
  alt: string;
  caption: string;
};

type SiteConfig = {
  name: string;
  role: string;
  experienceYears: number;
  location: string;
  email: string;
  phone: { label: string; href: string; visible: boolean };
  linkedInUrl: string;
  gitUrl: string | null;
  domain: string | null;
  resumeUrl: string | null;
  availability: string | null;
  portrait: PortfolioImage | null;
  personalPhotos: readonly PersonalPhoto[];
};

function configuredDomain() {
  // A hosted preview should never advertise itself as the production site.
  const environment = process.env.VERCEL_ENV;
  if (environment && environment !== "production") return null;
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const value =
    process.env.PORTFOLIO_URL?.trim() ||
    (environment === "production" && host ? `https://${host}` : "");
  if (!value) return null;

  const url = new URL(value);
  if (
    !["https:", "http:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash
  ) {
    throw new Error(
      "PORTFOLIO_URL must be an HTTP(S) origin without credentials, path, query or fragment.",
    );
  }

  return url.origin;
}

export const siteConfig: SiteConfig = {
  name: "Jeevan Jose",
  role: "Full Stack Developer",
  experienceYears: 4,
  location: "Kerala, India",
  email: "jeevanjose1997@gmail.com",
  phone: { label: "+91 7012031198", href: "tel:+917012031198", visible: false },
  linkedInUrl: "https://www.linkedin.com/in/jeevan-jose-j1997/",
  gitUrl: "https://github.com/jeevanjose1",
  domain: configuredDomain(),
  resumeUrl: "/documents/Jeevan-Jose-Resume.pdf",
  availability: "Open to full stack opportunities",
  portrait: {
    src: "/images/personal/jeevan-jose.png",
    alt: "Black-and-white portrait of Jeevan Jose",
  },
  personalPhotos: [
    {
      src: null,
      alt: "",
      caption: "Drawings and sketches",
      illustration: {
        src: "/images/artwork/sketchbook.svg",
        alt: "A pencil and a sketchbook open to a mountain drawing",
      },
    },
    {
      src: null,
      alt: "",
      caption: "Life with my cats",
      illustration: {
        src: "/images/artwork/cats.svg",
        alt: "Two cats looking out of an arched window",
      },
    },
    {
      src: null,
      alt: "",
      caption: "Stargazing",
      illustration: {
        src: "/images/artwork/astronomy.svg",
        alt: "A telescope pointing toward Saturn above the mountains",
      },
    },
  ],
};
