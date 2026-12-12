"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";

const content = [
  "[data-reveal]",
  ".reveal-media",
  ".project-facts > div",
  ".case-next",
  ".employer-heading",
  ".reference-employers li",
  ".reference-work:not(.reference-standalone) .reference-section-heading > :is(h2, .section-introduction)",
  ".profile-redesign:not(.reference-standalone) .profile-introduction-grid > div",
  ".profile-practice > div",
  ".profile-subheading",
  ".profile-photo-strip figure",
  ".profile-section-label",
  ".profile-job",
  ".profile-education-list > div",
  ".profile-tool-group",
  ".profile-questions details",
  ".profile-resume",
  ".reference-footer-quote > *",
  ".reference-signature",
].join(", ");

// Observe actual positions so expanding an answer or changing projects never
// leaves the next section waiting for a stale scroll offset.
export function revealOnScroll(elements: NodeListOf<HTMLElement>) {
  const compact = window.matchMedia("(max-width: 767px)").matches;
  const animations = new Map<Element, gsap.core.Tween>();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      animations.get(entry.target)?.restart(true);
      observer.unobserve(entry.target);
      animations.delete(entry.target);
    }
  });

  const positions = Array.from(elements, (element) => ({
    element,
    top: element.getBoundingClientRect().top,
  }));
  let previousTop = -Infinity;
  let delay = 0;
  for (const { element, top } of positions) {
    // Leave the first viewport and restored scroll positions alone.
    if (top < window.innerHeight) continue;
    delay = Math.abs(top - previousTop) < 4 ? Math.min(delay + 0.065, 0.2) : 0;
    previousTop = top;
    const media = element.matches(
      ".profile-photo-strip figure, .reveal-media, .reference-project-media",
    );
    const signature = element.matches(".reference-signature");
    const animation = gsap.from(element, {
      paused: true,
      opacity: 0,
      y: signature ? 36 : compact ? 12 : 20,
      ...(media && { scale: 0.975 }),
      ...(signature && { clipPath: "inset(0 0 90% 0)" }),
      duration: compact ? 0.5 : media || signature ? 0.85 : 0.66,
      delay,
      ease: "power3.out",
      clearProps: "transform,opacity,clipPath",
    });
    animations.set(element, animation);
    observer.observe(element);
  }
  return () => observer.disconnect();
}

export function SiteMotion() {
  const pathname = usePathname();
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () =>
        revealOnScroll(document.querySelectorAll<HTMLElement>(content)),
      );
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );
  return null;
}
