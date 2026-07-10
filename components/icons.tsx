import { cn } from "@/lib/utils";

/** Flat, chunky-stroke amenity icons — matched to the poster's bold line weight. */

function Base({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={cn("h-10 w-10", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {children}
    </svg>
  );
}

export function IconParking(props: { className?: string }) {
  return (
    <Base {...props}>
      <rect x="7" y="6" width="34" height="36" rx="3" />
      <path d="M18 34V14h7a6 6 0 0 1 0 12h-7" />
    </Base>
  );
}

export function IconWifi(props: { className?: string }) {
  return (
    <Base {...props}>
      <path d="M6 19a26 26 0 0 1 36 0" />
      <path d="M13 26a17 17 0 0 1 22 0" />
      <path d="M20 33a8 8 0 0 1 8 0" />
      <circle cx="24" cy="39" r="1.6" fill="currentColor" stroke="none" />
    </Base>
  );
}

export function IconAC(props: { className?: string }) {
  return (
    <Base {...props}>
      <path d="M24 5v38" />
      <path d="M24 5 19 10" />
      <path d="M24 5 29 10" />
      <path d="M6.7 14.5 41.3 33.5" />
      <path d="M6.7 14.5 12 15.2" />
      <path d="M6.7 14.5 9.5 9.8" />
      <path d="M41.3 14.5 6.7 33.5" />
      <path d="M41.3 14.5 36 13.8" />
      <path d="M41.3 14.5 38.5 19.2" />
    </Base>
  );
}

export function IconKitchen(props: { className?: string }) {
  return (
    <Base {...props}>
      <path d="M8 20h32l-3 18H11z" />
      <path d="M8 20a16 16 0 0 1 32 0" />
      <path d="M24 4v6" />
    </Base>
  );
}

export function IconBalcony(props: { className?: string }) {
  return (
    <Base {...props}>
      <path d="M6 20h36" />
      <path d="M6 20v18M42 20v18" />
      <path d="M12 20v18M18 20v18M24 20v18M30 20v18M36 20v18" />
      <path d="M6 12h36l-4 8H10z" />
    </Base>
  );
}

export function IconGrill(props: { className?: string }) {
  return (
    <Base {...props}>
      <ellipse cx="24" cy="20" rx="16" ry="6" />
      <path d="M8 20c0 8 7 13 16 13s16-5 16-13" />
      <path d="M24 33v9M17 42h14" />
    </Base>
  );
}

export function IconTv(props: { className?: string }) {
  return (
    <Base {...props}>
      <rect x="6" y="10" width="36" height="24" rx="2.5" />
      <path d="M17 40h14M24 34v6" />
      <path d="M13 16l6 5M35 16l-6 5" />
    </Base>
  );
}

export function IconSeaview(props: { className?: string }) {
  return (
    <Base {...props}>
      <circle cx="24" cy="16" r="6" />
      <path d="M6 30q4.5-5 9-0t9-5 9 5 9-5 9 5" />
      <path d="M6 38q4.5-5 9 0t9-5 9 5 9-5 9 5" />
    </Base>
  );
}

export function IconFence(props: { className?: string }) {
  return (
    <Base {...props}>
      <path d="M10 44V16l4-8 4 8v28M22 44V16l4-8 4 8v28M34 44V16l4-8 4 8v28" />
      <path d="M6 24h10M20 24h10M34 24h10" />
      <path d="M6 34h10M20 34h10M34 34h10" />
    </Base>
  );
}
