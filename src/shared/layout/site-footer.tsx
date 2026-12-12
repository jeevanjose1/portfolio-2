import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function SiteFooter() {
  return (
    <footer className="reference-footer">
      <div className="reference-footer-quote">
        <p>
          Clear interfaces.
          <br />
          Connected systems.
        </p>
        <span>Full stack development for web, mobile and AI applications.</span>
      </div>
      <Link
        className="reference-signature"
        href="/#home"
        aria-label="Jeevan Jose, home"
      >
        jeevan.
      </Link>
      <div className="reference-footer-bottom" id="contact" tabIndex={-1}>
        <div className="reference-footer-links">
          <div className="footer-contact-intro">
            <h2>Let’s discuss your requirements.</h2>
            <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            <p>
              {siteConfig.location} · {siteConfig.availability}
            </p>
          </div>
          <nav aria-label="Footer menu">
            <h2>Menu</h2>
            <Link href="/#home">
              Home <ArrowUpRight size={14} />
            </Link>
            <Link href="/work">
              Work <ArrowUpRight size={14} />
            </Link>
            <Link href="/about">
              About me <ArrowUpRight size={14} />
            </Link>
            <Link href="/#stack">
              Stack <ArrowUpRight size={14} />
            </Link>
          </nav>
          <nav aria-label="Contact links">
            <h2>Contact</h2>
            <a href={`mailto:${siteConfig.email}`}>
              Email <ArrowUpRight size={14} />
            </a>
            <a href={siteConfig.linkedInUrl}>
              LinkedIn <ArrowUpRight size={14} />
            </a>
            {siteConfig.gitUrl ? (
              <a href={siteConfig.gitUrl}>
                GitHub <ArrowUpRight size={14} />
              </a>
            ) : (
              <span className="footer-placeholder">GitHub — coming soon</span>
            )}
          </nav>
        </div>
        <p>Designed and built by {siteConfig.name}</p>
      </div>
    </footer>
  );
}
