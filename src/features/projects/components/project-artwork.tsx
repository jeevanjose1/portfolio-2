"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

const artwork: Record<string, string> = {
  flexicut: "An industrial sensor with a live signal trace",
  forumias: "Overlapping discussion bubbles above an open book",
  otaxi: "A ride route across a folded street map",
};

export function ProjectArtwork({ slug }: { slug: string }) {
  const image = useRef<HTMLImageElement>(null);
  const overlay = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = overlay.current;
    const source = image.current;
    if (!canvas || !source) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tiles = new Map<number, number>();
    let frame = 0;
    let width = 0;
    let height = 0;

    // Sample the same cover crop once per size, then redraw only active tiles.
    const mosaic = document.createElement("canvas");
    const sample = mosaic.getContext("2d");
    if (!sample) return;

    function paint(now: number) {
      frame = 0;
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (reduced.matches) {
        tiles.clear();
        return;
      }
      ctx.fillStyle = "#202020";
      for (const [key, end] of tiles) {
        if (now >= end) {
          tiles.delete(key);
          continue;
        }
        const col = key % canvas.width;
        const row = Math.floor(key / canvas.width);
        ctx.globalAlpha = Math.min(1, (end - now) / 210);
        ctx.drawImage(mosaic, col, row, 1, 1, col, row, 1, 1);
        ctx.globalAlpha *= ((key * 31) % 17) / 115;
        ctx.fillRect(col, row, 1, 1);
      }
      if (tiles.size) frame = requestAnimationFrame(paint);
    }

    function ripple(event: PointerEvent) {
      if (!canvas || !sample || !source?.naturalWidth || reduced.matches)
        return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      if (width !== bounds.width || height !== bounds.height) {
        width = bounds.width;
        height = bounds.height;
        const size = Math.max(8, Math.min(16, Math.round(width / 42)));
        mosaic.width = canvas.width = Math.round(width / size);
        mosaic.height = canvas.height = Math.round(height / size);
        const scale = Math.max(
          width / source.naturalWidth,
          height / source.naturalHeight,
        );
        const w = (source.naturalWidth * scale * mosaic.width) / width;
        const h = (source.naturalHeight * scale * mosaic.height) / height;
        sample.drawImage(
          source,
          (mosaic.width - w) / 2,
          (mosaic.height - h) / 2,
          w,
          h,
        );
        tiles.clear();
      }
      const x = Math.floor(
        ((event.clientX - bounds.left) * canvas.width) / width,
      );
      const y = Math.floor(
        ((event.clientY - bounds.top) * canvas.height) / height,
      );
      const now = performance.now();
      for (
        let j = Math.max(0, y - 5);
        j <= Math.min(canvas.height - 1, y + 5);
        j++
      ) {
        for (
          let i = Math.max(0, x - 5);
          i <= Math.min(canvas.width - 1, x + 5);
          i++
        ) {
          const distance = Math.hypot(i - x, j - y);
          const key = j * canvas.width + i;
          const noise = ((key * 37) % 73) / 73;
          if (distance < 3.4 + noise * 2) {
            tiles.set(key, now + 255 + noise * 230 - distance * 28);
          }
        }
      }
      if (!frame) frame = requestAnimationFrame(paint);
    }
    canvas.addEventListener("pointermove", ripple);
    canvas.addEventListener("pointerdown", ripple);
    return () => {
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointermove", ripple);
      canvas.removeEventListener("pointerdown", ripple);
    };
  }, [slug]);

  return (
    <div className="project-artwork">
      <Image
        ref={image}
        src={`/images/artwork/${slug}.svg`}
        alt={artwork[slug]}
        fill
        unoptimized
      />
      <canvas ref={overlay} aria-hidden="true" />
    </div>
  );
}
