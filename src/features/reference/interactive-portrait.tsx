"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import type { PortfolioImage } from "@/config/site.config";

function followPointer(event: PointerEvent<HTMLDivElement>) {
  const frame = event.currentTarget;
  const bounds = frame.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  frame.style.setProperty("--focus-x", `${x * 100}%`);
  frame.style.setProperty("--focus-y", `${y * 100}%`);
}

function focusOnTap(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "touch") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // A completed tap gets a full focus cycle. Swiping to scroll cancels pointerup.
  event.currentTarget
    .querySelector("img")
    ?.animate(
      [
        { scale: 1, easing: "ease-out" },
        { scale: 1.05, offset: 0.36, easing: "ease-in-out" },
        { scale: 1 },
      ],
      { duration: 850 },
    );
}

export function InteractivePortrait({
  portrait,
}: {
  portrait: PortfolioImage;
}) {
  return (
    <div
      className="reference-portrait portrait-focus"
      onPointerEnter={followPointer}
      onPointerMove={followPointer}
      onPointerUp={focusOnTap}
    >
      <Image
        src={portrait.src}
        alt={portrait.alt}
        fill
        draggable={false}
        sizes="(min-width: 1280px) 384px, (min-width: 768px) 320px, 288px"
        preload
      />
    </div>
  );
}
