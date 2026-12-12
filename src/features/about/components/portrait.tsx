import Image from "next/image";
import { UserRound } from "lucide-react";
import { siteConfig } from "@/config/site.config";

export function Portrait({ className }: { className: string }) {
  const { portrait } = siteConfig;
  return (
    <figure className={`portrait-study ${className}`}>
      <div className="portrait-frame">
        {portrait ? (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="(max-width: 544px) 160px, (max-width: 880px) 32vw, 272px"
          />
        ) : (
          <>
            <UserRound size={26} strokeWidth={1.5} aria-hidden />
            <span>Portrait placeholder</span>
          </>
        )}
      </div>
    </figure>
  );
}
