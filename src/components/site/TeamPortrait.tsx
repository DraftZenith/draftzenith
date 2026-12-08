import { useEffect, useState } from "react";

type TeamPortraitProps = {
  index: number;
  alt: string;
  className?: string;
};

export function TeamPortrait({ index, alt, className = "" }: TeamPortraitProps) {
  const [spriteSrc, setSpriteSrc] = useState<string | null>(null);
  const offset = (index * 100) / 7;

  useEffect(() => {
    let active = true;
    fetch("/dz-team/team-portraits.b64.txt", { cache: "force-cache" })
      .then((response) => {
        if (!response.ok) throw new Error("Unable to load the Draft Zenith team portrait asset.");
        return response.text();
      })
      .then((encoded) => {
        const clean = encoded.trim();
        if (!clean.startsWith("UklGR") || clean.length < 1000) {
          throw new Error("The Draft Zenith team portrait asset is invalid.");
        }
        if (active) setSpriteSrc(`data:image/webp;base64,${clean}`);
      })
      .catch(() => {
        if (active) setSpriteSrc(null);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className={`relative aspect-square overflow-hidden bg-[#E9E0D2] ${className}`}>
      {spriteSrc ? (
        <img
          src={spriteSrc}
          alt={alt}
          width="1008"
          height="144"
          loading="lazy"
          decoding="async"
          className="absolute left-0 top-0 h-full max-w-none"
          style={{ width: "700%", transform: `translateX(-${offset}%)` }}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <span className="text-xs font-medium tracking-wide text-[#725337]">Portrait loading…</span>
        </div>
      )}
    </div>
  );
}
