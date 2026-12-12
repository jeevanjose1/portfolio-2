import { makeMetadata } from "@/config/seo.config";
import { ReferenceAbout } from "@/features/reference";
export const metadata = makeMetadata({
  title: "About",
  description:
    "Get to know Jeevan Jose, a full stack developer working across interfaces, backend services and AI integrations, based in Kerala, India.",
  path: "/about",
});
export default function AboutPage() {
  return <ReferenceAbout standalone />;
}
