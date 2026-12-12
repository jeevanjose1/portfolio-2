import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function AboutSection() {
  return (
    <section
      id="about"
      className="profile-section profile-intro shell"
      aria-labelledby="about-title"
    >
      <div className="profile-intro-grid">
        <div className="about-intro-heading" data-reveal>
          <p className="eyebrow profile-kicker">About me</p>
          <h2 id="about-title" className="profile-heading">
            I came to code through animation.
          </h2>
          <Link className="text-link profile-link" href="/about">
            More about me <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </div>
        <div className="about-intro-body" data-reveal>
          <p className="profile-lede">
            Studying animation and graphic design taught me to pay attention to
            what catches someone’s eye, what helps them orient themselves, and
            how a small change in timing can make an interaction feel clearer.
          </p>
          <dl className="about-focus">
            <div>
              <dt>What I build</dt>
              <dd>
                Web and mobile applications, from industrial dashboards to
                online communities and booking tools.
              </dd>
            </div>
            <div>
              <dt>What I care about</dt>
              <dd>
                Making complex tasks straightforward, including on small screens
                and unreliable connections.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
