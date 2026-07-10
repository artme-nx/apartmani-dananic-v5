import { cn } from "@/lib/utils";

const TONE_LAYERS = {
  teal: { shadow: "var(--duotone-teal-shadow)", light: "var(--duotone-teal-light)" },
  terracotta: { shadow: "var(--duotone-terracotta-shadow)", light: "var(--duotone-terracotta-light)" },
} as const;

export function DuotonePhoto({
  src,
  alt,
  tone = "teal",
  className,
  sizes,
  priority,
}: {
  src: string;
  alt: string;
  tone?: "teal" | "terracotta";
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const layers = TONE_LAYERS[tone];
  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      {/* Static export + external curated photos: plain <img> is intentional (images.unsplash.com, unoptimized). */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        sizes={sizes}
        className="block h-full w-full object-cover"
        style={{ filter: "grayscale(1) contrast(1.12) brightness(1.02)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: layers.shadow, mixBlendMode: "multiply", opacity: 0.9 }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: layers.light, mixBlendMode: "screen", opacity: 0.22 }}
      />
    </div>
  );
}
