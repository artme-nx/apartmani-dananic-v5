import { DuotonePhoto } from "@/components/duotone-photo";
import { SunMotif, WaveMotif, SeagullMotif } from "@/components/motifs";
import { PHOTO_IDS, unsplashUrl } from "@/lib/photos";

export function Hero() {
  return (
    <section
      id="pocetna"
      className="relative overflow-hidden bg-[var(--teal-deep)] pt-28 pb-0 text-[#F5EAD0] md:pt-36"
    >
      {/* Flat sunburst block, decorative only */}
      <SunMotif
        data-reveal
        className="pointer-events-none absolute -right-16 -top-10 h-72 w-72 text-[var(--mustard)] opacity-90 md:-right-4 md:top-6 md:h-[26rem] md:w-[26rem]"
      />
      <SeagullMotif className="pointer-events-none absolute left-[8%] top-[18%] h-6 w-16 text-[#DCEAE8]/70" />
      <SeagullMotif className="pointer-events-none absolute left-[16%] top-[26%] h-4 w-10 text-[#DCEAE8]/50" />

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[1.15fr_0.85fr] md:items-end md:gap-6 md:px-8">
        <div className="relative z-10">
          <p data-reveal className="text-label mb-5 flex items-center gap-3 text-[0.72rem] text-[var(--mustard)]">
            <span className="h-px w-8 bg-[var(--mustard)]" />
            Apartmani &amp; sobe — Jadranska obala
          </p>

          <h1
            data-reveal
            className="font-display text-[clamp(3.2rem,13vw,8rem)] leading-[0.86] tracking-wide text-[#FBF5E6]"
          >
            VODICE
            <br />
            <span className="text-[var(--terracotta)]">DANANIĆ</span>
          </h1>

          <p data-reveal className="mt-6 max-w-md text-base leading-relaxed text-[#DCEAE8] md:text-lg">
            Dva obiteljska apartmana s teasom, tek 300 metara od mora — mirna
            strana Vodica s pogledom prema Tribunju i otocima.
          </p>

          <div data-reveal className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#kontakt"
              className="text-label rounded-md bg-[var(--terracotta)] px-6 py-3.5 text-[0.78rem] text-[#FBF5E6] transition-colors hover:bg-[var(--mustard)] hover:text-[var(--teal-deep)]"
            >
              Pošaljite upit
            </a>
            <a
              href="tel:+385917203959"
              className="text-label rounded-md border border-[#DCEAE8]/40 px-6 py-3.5 text-[0.78rem] text-[#F5EAD0] transition-colors hover:border-[var(--mustard)] hover:text-[var(--mustard)]"
            >
              +385 91 720 3959
            </a>
          </div>

          <div
            data-reveal
            className="text-label mt-10 flex flex-wrap gap-x-8 gap-y-2 border-t border-[#DCEAE8]/20 pt-5 text-[0.66rem] text-[#B9CFCC]"
          >
            <span>300 M DO PLAŽE</span>
            <span>800 M DO CENTRA</span>
            <span>2 APARTMANA · 3★</span>
            <span>PARKING U DVORIŠTU</span>
          </div>
        </div>

        {/* Postcard photo insert */}
        <div data-reveal className="relative z-10 mx-auto w-full max-w-sm md:mx-0 md:max-w-none">
          <div className="rotate-[2deg] rounded-md border-[6px] border-[#FBF5E6] bg-[#FBF5E6] p-1.5 shadow-[10px_14px_0_rgba(0,0,0,0.18)]">
            <DuotonePhoto
              src={unsplashUrl(PHOTO_IDS.coastalTown, 900, 1125)}
              alt="Dalmatinska obala — ilustrativna razglednica jadranske rivijere"
              tone="teal"
              className="aspect-[4/5] w-full"
            />
          </div>
          <div className="text-label absolute -bottom-4 -left-4 rotate-[-4deg] rounded bg-[var(--mustard)] px-3 py-1.5 text-[0.62rem] text-[var(--teal-deep)] shadow-[3px_3px_0_rgba(0,0,0,0.2)]">
            POZDRAV IZ VODICA
          </div>
        </div>
      </div>

      <div className="relative mt-16 md:mt-20">
        <WaveMotif className="block h-8 w-full text-[var(--background)] md:h-12" />
      </div>
    </section>
  );
}
