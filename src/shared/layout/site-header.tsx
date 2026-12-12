import Link from "next/link";
import {
  Home,
  BriefcaseBusiness,
  UserRound,
  Layers,
  ChevronDown,
} from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { navigation } from "@/config/navigation.config";
import { projects } from "@/features/projects/data/projects";
import { MobileMenu } from "./mobile-menu";
import { DotArrow } from "@/features/reference/dot-arrow";

export function SiteHeader() {
  return (
    <header className="floating-header" id="top">
      <div className="floating-header-group">
        <nav className="floating-nav" aria-label="Main navigation">
          <Link href="/#home">
            <Home size={16} />
            <span>Home</span>
          </Link>
          <div className="nav-dropdown">
            <Link href="/#work">
              <BriefcaseBusiness size={16} />
              <span>Work</span>
              <ChevronDown size={12} />
            </Link>
            <div className="nav-dropdown-content">
              <Link href="/work">All projects</Link>
              {projects.map(({ slug, name }) => (
                <Link key={slug} href={`/work/${slug}`}>
                  {name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/#about">
            <UserRound size={16} />
            <span>About</span>
          </Link>
          <Link href="/#stack">
            <Layers size={16} />
            <span>Stack</span>
          </Link>
        </nav>
        <MobileMenu items={navigation} />
        <a href={`mailto:${siteConfig.email}`} className="dot-button">
          <DotArrow />
          <span>Let’s talk</span>
        </a>
      </div>
    </header>
  );
}
