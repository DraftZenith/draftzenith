type TeamPortraitProps = {
  index: number;
  alt: string;
  className?: string;
};

export function TeamPortrait({ index, alt, className = "" }: TeamPortraitProps) {
  const offset = (index * 100) / 7;

  return (
    <div className={`relative aspect-square overflow-hidden bg-[#E9E0D2] ${className}`}>
      <img
        src="/dz-team/team-portraits.webp"
        alt={alt}
        width={840}
        height={120}
        loading="eager"
        decoding="async"
        className="absolute left-0 top-0 h-full max-w-none"
        style={{
          width: "700%",
          height: "100%",
          transform: `translateX(-${offset}%)`,
        }}
      />
    </div>
  );
}
