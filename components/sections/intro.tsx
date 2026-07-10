import { DuotonePhoto } from "@/components/duotone-photo";
import { WaveLineMotif } from "@/components/motifs";
import { PHOTO_IDS, unsplashUrl } from "@/lib/photos";

export function Intro() {
  return (
    <section className="relative bg-[var(--background)] py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:items-center md:gap-16 md:px-8">
        <div data-reveal className="order-2 md:order-1">
          <div className="rotate-[-2deg] rounded-md border-[6px] border-[var(--card)] bg-[var(--card)] shadow-[10px_14px_0_rgba(32,48,43,0.12)]">
            <DuotonePhoto
              src={unsplashUrl(PHOTO_IDS.balconyPlants, 1000, 800)}
              alt="Balkon prepun bilja — ilustrativna fotografija dalmatinske arhitekture"
              tone="terracotta"
              className="aspect-[5/4] w-full"
            />
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="text-label mb-4 flex items-center gap-3 text-[0.72rem] text-[var(--terracotta)]">
            <span className="h-px w-8 bg-[var(--terracotta)]" />
            Naša priča
          </p>
          <h2 data-reveal className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[0.92] text-[var(--foreground)]">
            Obiteljska kuća,
            <br />
            otvorena vrata
          </h2>
          <p data-reveal className="mt-6 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg">
            Apartmani Dananić su manja, obiteljski vođena kuća u mirnom dijelu
            Vodica — ne veliki kompleks, nego dva prostrana apartmana koja
            iznajmljujemo iz godine u godinu istim i novim gostima. Kuća stoji
            u ograđenom dvorištu, sa slobodnim parkingom i pogledom prema
            Tribunju i okolnim otocima.
          </p>
          <p data-reveal className="mt-4 max-w-xl text-base leading-relaxed text-[var(--muted-foreground)]">
            Vodice su živahna marina i turističko središte šibenske rivijere —
            od nas je more sedam minuta hoda, a šetnica, riva i konobe centra
            desetak minuta više.
          </p>
          <WaveLineMotif data-reveal className="mt-8 h-4 w-32 text-[var(--terracotta)]" />
        </div>
      </div>
    </section>
  );
}
