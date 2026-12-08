import portraitData from "@/assets/team-portrait-hires";

const teamPortraits = `data:image/webp;base64,${portraitData}`;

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
      className={`relative mx-auto aspect-square w-full max-w-[288px] overflow-hidden bg-[#EBE0D2] ${className}`}
    >
      <img
        src={teamPortraits}
        alt={alt}
        width={2016}
        height={288}
        loading="lazy"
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
