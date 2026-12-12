import { makeMetadata } from "@/config/seo.config";
import { ReferenceProjects } from "@/features/reference/projects";
import { projects } from "@/features/projects/data/projects";

export const metadata = makeMetadata({
  title: "Selected work",
  description:
    "Explore Jeevan Jose’s development work across industrial monitoring, online communities and taxi booking.",
  path: "/work",
});

export default function WorkPage() {
  return <ReferenceProjects projects={projects} standalone />;
}
