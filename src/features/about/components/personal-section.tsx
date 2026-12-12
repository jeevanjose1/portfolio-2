import Image from "next/image";

import { siteConfig } from "@/config/site.config";

export function PersonalSection({ showIndex = true }: { showIndex?: boolean }) {
  return (
    <section id="personal" className="profile-section personal-section">
      <div className="shell">
        <p className="eyebrow profile-kicker">
          {showIndex && (
            <>
              <span>05</span> /{" "}
            </>
          )}
          Beyond the screen
        </p>
        <div className="personal-grid">
          <div className="personal-intro" data-reveal>
            <h2 className="profile-heading">Away from the keyboard.</h2>
            <p>
              Outside work, I draw, read about science and astronomy, watch
              films and spend time with my cats. Animation still shapes what I
              notice about a scene, from its composition to the timing of a
              small gesture.
            </p>
          </div>
          <div className="personal-gallery">
            {siteConfig.personalPhotos.map((photo) => (
              <figure
                className="personal-figure reveal-media"
                key={photo.caption}
              >
                <div className="personal-image">
                  <Image
                    alt={photo.src ? photo.alt : photo.illustration.alt}
                    fill
                    sizes="(max-width: 540px) 90vw, (max-width: 900px) 46vw, 33vw"
                    src={photo.src || photo.illustration.src}
                  />
                </div>
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
