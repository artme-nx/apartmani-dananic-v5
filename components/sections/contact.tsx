import { SunburstBadge, WaveMotif } from "@/components/motifs";

export function Contact() {
  return (
    <section id="kontakt" className="relative overflow-hidden bg-[var(--teal-deep)] pt-20 text-[#F5EAD0] md:pt-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-14 md:grid-cols-[1fr_0.8fr] md:items-center md:gap-10">
          <div data-reveal>
            <p className="text-label mb-4 flex items-center gap-3 text-[0.72rem] text-[var(--mustard)]">
              <span className="h-px w-8 bg-[var(--mustard)]" />
              Upit &amp; rezervacija
            </p>
            <h2 className="font-display text-[clamp(2.4rem,6vw,4.2rem)] leading-[0.9] text-[#FBF5E6]">
              Javite nam se
              <br />
              izravno
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-[#DCEAE8] md:text-lg">
              Bez posrednika i platformi — nazovite ili pišite izravno obitelji
              Dananić za dostupnost termina i cijenu za vaš odabrani datum.
            </p>

            <div data-reveal-group className="mt-9 space-y-5">
              <a data-reveal-item href="tel:+385917203959" className="group flex items-center gap-4">
                <span className="text-label flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--terracotta)] text-sm text-[#FBF5E6]">
                  ✆
                </span>
                <span>
                  <span className="block text-label text-[0.62rem] text-[#B9CFCC]">Telefon</span>
                  <span className="font-display text-xl tracking-wide text-[#FBF5E6] group-hover:text-[var(--mustard)]">
                    +385 91 720 3959
                  </span>
                </span>
              </a>

              <a data-reveal-item href="mailto:dananicmarijan@gmail.com" className="group flex items-center gap-4">
                <span className="text-label flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--terracotta)] text-sm text-[#FBF5E6]">
                  ✉
                </span>
                <span>
                  <span className="block text-label text-[0.62rem] text-[#B9CFCC]">E-mail</span>
                  <span className="font-display text-xl tracking-wide text-[#FBF5E6] group-hover:text-[var(--mustard)] break-all">
                    dananicmarijan@gmail.com
                  </span>
                </span>
              </a>

              <div data-reveal-item className="flex items-center gap-4">
                <span className="text-label flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--terracotta)] text-sm text-[#FBF5E6]">
                  ⚑
                </span>
                <span>
                  <span className="block text-label text-[0.62rem] text-[#B9CFCC]">Adresa</span>
                  <span className="font-display text-xl tracking-wide text-[#FBF5E6]">
                    Prvička 7, 22211 Vodice
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div data-reveal className="mx-auto md:mx-0">
            <SunburstBadge className="h-56 w-56 text-[var(--mustard)] md:h-64 md:w-64">
              <p className="font-display text-lg leading-tight tracking-wide text-[var(--teal-deep)]">
                POZDRAV
                <br />
                IZ
                <br />
                VODICA
              </p>
            </SunburstBadge>
          </div>
        </div>
      </div>

      <div className="relative mt-16">
        <WaveMotif className="block h-8 w-full text-[#20302B] md:h-12" />
      </div>
    </section>
  );
}
