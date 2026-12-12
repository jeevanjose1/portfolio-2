"use client";

import { useEffect, useRef, useState } from "react";

type ArchiveItem = { slug: string; name: string; index: string };

export function ArchiveNavigation({ items }: { items: ArchiveItem[] }) {
  const [current, setCurrent] = useState(items[0]?.slug);
  const navigation = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navigation.current;
    if (!nav) return;

    let observer: IntersectionObserver | undefined;
    function syncHash() {
      const item = items.find(
        ({ slug }) => location.hash === `#project-${slug}`,
      );
      if (item) setCurrent(item.slug);
    }

    function observeReadingPosition() {
      if (!nav || !("IntersectionObserver" in window)) return;
      observer?.disconnect();
      const offset = Number.parseFloat(getComputedStyle(nav).top) || 0;
      const top = Math.min(
        window.innerHeight - 1,
        offset + nav.offsetHeight + 12,
      );
      const bottom = window.innerHeight - top - 1;
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.find((entry) => entry.isIntersecting);
          if (visible) setCurrent(visible.target.id.slice("project-".length));
        },
        { rootMargin: `-${top}px 0px -${bottom}px 0px` },
      );
      for (const { slug } of items) {
        const spread = document.getElementById(`project-${slug}`);
        if (spread) observer.observe(spread);
      }
    }

    syncHash();
    observeReadingPosition();
    window.addEventListener("hashchange", syncHash);
    window.addEventListener("resize", observeReadingPosition);
    return () => {
      observer?.disconnect();
      window.removeEventListener("hashchange", syncHash);
      window.removeEventListener("resize", observeReadingPosition);
    };
  }, [items]);

  return (
    <nav
      className="spread-contents"
      aria-label="Jump to project"
      ref={navigation}
    >
      {items.map((item) => (
        <a
          key={item.slug}
          href={`#project-${item.slug}`}
          aria-current={current === item.slug ? "location" : undefined}
        >
          <span>{item.index}</span>
          {item.name}
        </a>
      ))}
    </nav>
  );
}
