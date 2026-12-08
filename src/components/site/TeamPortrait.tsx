type TeamPortraitProps = {
  index: number;
  alt: string;
  className?: string;
};

export function TeamPortrait({ index, alt, className = "" }: TeamPortraitProps) {
  const safeIndex = Math.min(6, Math.max(0, index));
  const offset = (safeIndex * 100) / 7;

  return (
    <div
      className={`relative aspect-square w-full overflow-hidden bg-[#E9E0D2] ${className}`}
    >
      <img
        src="/team-portraits.webp"
        alt={alt}
        width={840}
        height={120}
        loading="eager"
        decoding="async"
        draggable={false}
        className="absolute left-0 top-0 block h-full max-w-none"
        style={{
          width: "700%",
          height: "100%",
          transform: `translateX(-${offset}%)`,
        }}
      />
    </div>
  );
}
