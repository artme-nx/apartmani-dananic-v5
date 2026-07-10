import { DuotonePhoto } from "@/components/duotone-photo";
import { CompassMotif, SeagullMotif } from "@/components/motifs";
import { PHOTO_IDS, unsplashUrl } from "@/lib/photos";

const STOPS = [
  { dist: "0 m", label: "Apartmani Dananić", note: "Prvička 7, mirna strana Vodica" },
  { dist: "300 m", label: "Plaža", note: "≈ 7 minuta hoda do mora" },
  { dist: "800 m", label: "Centar i riva", note: "restorani, trgovine, šetnica" },
  { dist: "—", label: "Pogled", note: "prema Tribunju i okolnim otocima" },
];

export function Location() {
  return (
    <section id="lokacija" className="relative bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-14 md:grid-cols-[1fr_1fr] md:items-center md:gap-16">
          <div data-reveal>
            <p className="text-label mb-4 flex items-center gap-3 text-[0.72rem] text-[var(--terracotta)]">
              <span className="h-px w-8 bg-[var(--terracotta)]" />
              Lokacija
            </p>
            <h2 className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[0.92] text-[var(--foreground)]">
              Blizu mora,
              <br />
              daleko od gužve
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg">
              Kuća se nalazi u tihom dijelu Vodica, na šibenskoj rivijeri —
              dovoljno blizu plaži i rivi za lagana jutra i večernje šetnje, a
              dovoljno mirno za pravi odmor.
            </p>

            <ol data-reveal-group className="relative mt-10 space-y-7 border-l-2 border-dashed border-[var(--terracotta)]/40 pl-8">
              {STOPS.map((s) => (
                <li key={s.label} data-reveal-item className="relative">
                  <span className="absolute -left-[38px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--terracotta)]" />
                  <p className="text-label text-[0.68rem] text-[var(--terracotta)]">{s.dist}</p>
                  <p className="font-display text-xl tracking-wide text-[var(--foreground)]">{s.label}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">{s.note}</p>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal className="relative">
            <CompassMotif className="pointer-events-none absolute -right-6 -top-10 h-24 w-24 text-[var(--terracotta)] opacity-70 md:h-32 md:w-32" />
            <div className="rotate-[1.5deg] rounded-md border-[6px] border-[var(--card)] bg-[var(--card)] shadow-[10px_14px_0_rgba(32,48,43,0.12)]">
              <DuotonePhoto
                src={unsplashUrl(PHOTO_IDS.beachUmbrellas, 900, 1125)}
                alt="Pogled odozgo na plažu s ležaljkama — ilustrativna fotografija"
                tone="teal"
                className="aspect-[4/5] w-full"
              />
            </div>
            <SeagullMotif className="pointer-events-none absolute -bottom-6 left-6 h-6 w-16 text-[var(--terracotta)]/60" />
          </div>
        </div>
      </div>
    </section>
  );
}
