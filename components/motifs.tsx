import { cn } from "@/lib/utils";

/** Flat geometric decorative motifs — 60s/70s Adriatic travel-poster iconography. */

type SvgProps = { className?: string } & React.SVGAttributes<SVGSVGElement>;

export function SunMotif({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 200 200" className={cn(className)} aria-hidden data-hero-sun {...rest}>
      <circle cx="100" cy="100" r="46" fill="currentColor" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const inner = 62;
        const outer = i % 2 === 0 ? 96 : 82;
        const x1 = 100 + inner * Math.cos(angle);
        const y1 = 100 + inner * Math.sin(angle);
        const x2 = 100 + outer * Math.cos(angle);
        const y2 = 100 + outer * Math.sin(angle);
        return (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
        );
      })}
    </svg>
  );
}

export function WaveMotif({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 400 40" preserveAspectRatio="none" className={cn(className)} aria-hidden {...rest}>
      <path
        d="M0 20 Q 25 0 50 20 T 100 20 T 150 20 T 200 20 T 250 20 T 300 20 T 350 20 T 400 20 V40 H0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function WaveLineMotif({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 400 24" className={cn(className)} aria-hidden preserveAspectRatio="none" {...rest}>
      <path
        d="M0 12 Q 25 0 50 12 T 100 12 T 150 12 T 200 12 T 250 12 T 300 12 T 350 12 T 400 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PalmMotif({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 120 160" className={cn(className)} aria-hidden {...rest}>
      <path d="M58 160 C58 110 60 90 62 70" stroke="currentColor" strokeWidth="8" fill="none" strokeLinecap="round" />
      <g fill="currentColor">
        <path d="M62 70 C40 62 18 66 4 52 C24 46 46 48 62 62 Z" />
        <path d="M62 70 C48 48 46 24 56 4 C70 20 70 46 62 70 Z" />
        <path d="M62 70 C74 44 96 32 118 36 C104 54 84 66 62 70 Z" />
        <path d="M62 70 C46 54 22 50 2 60 C18 70 42 76 62 70 Z" />
        <path d="M62 70 C70 50 90 40 112 44 C100 58 82 68 62 70 Z" />
      </g>
    </svg>
  );
}

export function SeagullMotif({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 60 20" className={cn(className)} aria-hidden {...rest}>
      <path
        d="M2 14 C 8 2, 14 2, 20 12 C 26 2, 32 2, 38 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CompassMotif({ className, ...rest }: SvgProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn(className)} aria-hidden {...rest}>
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="4" />
      <circle cx="50" cy="50" r="3" fill="currentColor" />
      <path d="M50 10 L58 50 L50 90 L42 50 Z" fill="currentColor" />
      <path d="M10 50 L50 42 L90 50 L50 58 Z" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function SunburstBadge({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 22.5 * Math.PI) / 180;
          const x1 = 100 + 70 * Math.cos(angle);
          const y1 = 100 + 70 * Math.sin(angle);
          const x2 = 100 + 98 * Math.cos(angle);
          const y2 = 100 + 98 * Math.sin(angle);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          );
        })}
        <circle cx="100" cy="100" r="68" fill="currentColor" />
      </svg>
      <div className="relative z-10 text-center">{children}</div>
    </div>
  );
}
