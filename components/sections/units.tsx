import { WaveLineMotif } from "@/components/motifs";
import {
  IconAC,
  IconBalcony,
  IconKitchen,
  IconTv,
  IconWifi,
} from "@/components/icons";

const FEATURES = [
  { icon: IconBalcony, label: "2 spavaće sobe, 4+2 ležaja" },
  { icon: IconKitchen, label: "Opremljena kuhinja" },
  { icon: IconBalcony, label: "Balkon sa stolom i stolicama" },
  { icon: IconAC, label: "Klima uređaj" },
  { icon: IconTv, label: "TV sa satelitskim programom" },
  { icon: IconWifi, label: "Besplatan WiFi" },
];

const UNITS = [
  {
    name: "Plavi apartman",
    tag: "55 m² · 3★",
    block: "bg-[var(--teal)]",
    tagBg: "bg-[var(--teal-deep)]",
  },
  {
    name: "Crveni apartman",
    tag: "55 m² · 3★",
    block: "bg-[var(--terracotta)]",
    tagBg: "bg-[var(--duotone-terracotta-shadow)]",
  },
];

export function Units() {
  return (
    <section id="apartmani" className="relative bg-[var(--muted)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div data-reveal className="mb-14 max-w-2xl">
          <p className="text-label mb-4 flex items-center gap-3 text-[0.72rem] text-[var(--terracotta)]">
            <span className="h-px w-8 bg-[var(--terracotta)]" />
            Smještaj
          </p>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[0.92] text-[var(--foreground)]">
            Dva apartmana,
            <br />
            svaki svoje boje
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[var(--muted-foreground)] md:text-lg">
            Plavi i Crveni apartman — jednake veličine i sadržaja, svaki s
            vlastitim ulazom i balkonom. Idealni za dvije obitelji zajedno ili
            za dva odvojena boravka u istom dvorištu.
          </p>
        </div>

        <div data-reveal-group className="grid gap-8 md:grid-cols-2">
          {UNITS.map((unit) => (
            <div
              key={unit.name}
              data-reveal-item
              className="overflow-hidden rounded-lg border-2 border-[var(--foreground)]/10 bg-[var(--card)] shadow-[8px_8px_0_rgba(32,48,43,0.1)]"
            >
              <div className={`relative flex h-40 items-center justify-center ${unit.block}`}>
                <span className="font-display text-4xl tracking-wide text-[#FBF5E6] md:text-5xl">
                  {unit.name.split(" ")[0].toUpperCase()}
                </span>
                <span
                  className={`text-label absolute right-4 top-4 rounded px-3 py-1 text-[0.62rem] text-[#FBF5E6] ${unit.tagBg}`}
                >
                  {unit.tag}
                </span>
              </div>
              <div className="p-7">
                <h3 className="font-display text-2xl tracking-wide text-[var(--foreground)]">
                  {unit.name}
                </h3>
                <WaveLineMotif className="mt-3 h-3 w-24 text-[var(--terracotta)]" />
                <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {FEATURES.map((f) => (
                    <li key={f.label} className="flex items-center gap-2.5 text-sm text-[var(--muted-foreground)]">
                      <f.icon className="h-6 w-6 shrink-0 text-[var(--terracotta)]" />
                      {f.label}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <p data-reveal className="mt-10 max-w-2xl text-sm leading-relaxed text-[var(--muted-foreground)]">
          Kapacitet oba apartmana zajedno je do 8 osoba. Cijena po noćenju
          uključuje boravišnu pristojbu i korištenje klima uređaja — za točan
          cjenik po sezoni javite se izravno telefonom ili e-mailom.
        </p>
      </div>
    </section>
  );
}
