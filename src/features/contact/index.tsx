import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { CopyEmail } from "./copy-email";

export function ContactSection() {
  const { email, gitUrl, linkedInUrl, phone, resumeUrl } = siteConfig;

  return (
    <section
      id="contact"
      className="contact-section"
      aria-labelledby="contact-heading"
    >
      <div className="shell contact-shell">
        <h2 id="contact-heading">Get in touch</h2>
        <div className="contact-columns layout-grid">
          <p className="contact-description">
            I’m open to frontend development roles, interesting projects and
            conversations about how to build better digital products.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${email}`} className="contact-email">
              {email} <ArrowUpRight size={22} aria-hidden />
            </a>
            <div className="contact-links">
              <CopyEmail email={email} />
              <a className="text-link" href={linkedInUrl}>
                LinkedIn <ArrowUpRight size={14} aria-hidden />
              </a>
              {gitUrl && (
                <a className="text-link" href={gitUrl}>
                  GitHub <ArrowUpRight size={14} aria-hidden />
                </a>
              )}
              {resumeUrl && (
                <a className="text-link" href={resumeUrl} download>
                  Resume <ArrowDownToLine size={14} aria-hidden />
                </a>
              )}
              {phone.visible && (
                <a className="text-link" href={phone.href}>
                  {phone.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
