import portraitData1 from "@/assets/team-portrait-b64.txt?raw";
import portraitData2 from "@/assets/team-portrait-b64-2.txt?raw";
import portraitData3 from "@/assets/team-portrait-b64-3.txt?raw";

const teamPortraits = `data:image/webp;base64,${portraitData1}${portraitData2}${portraitData3}`;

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
        src={teamPortraits}
        alt={alt}
        width={1120}
        height={160}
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
