import {
  IconAC,
  IconBalcony,
  IconFence,
  IconGrill,
  IconKitchen,
  IconParking,
  IconSeaview,
  IconTv,
  IconWifi,
} from "@/components/icons";

const AMENITIES = [
  { icon: IconParking, label: "Parking", note: "u ograđenom dvorištu" },
  { icon: IconWifi, label: "WiFi", note: "besplatan u cijeloj kući" },
  { icon: IconAC, label: "Klima", note: "u cijeni noćenja" },
  { icon: IconKitchen, label: "Kuhinja", note: "potpuno opremljena" },
  { icon: IconBalcony, label: "Balkon", note: "stol i stolice" },
  { icon: IconGrill, label: "Roštilj", note: "za ljetne večeri" },
  { icon: IconTv, label: "SAT TV", note: "satelitski program" },
  { icon: IconSeaview, label: "Pogled", note: "na Tribunj i otoke" },
  { icon: IconFence, label: "Dvorište", note: "mirno i ograđeno" },
];

export function Amenities() {
  return (
    <section id="sadrzaj" className="relative bg-[var(--teal-deep)] py-20 text-[#F5EAD0] md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div data-reveal className="mb-14 max-w-2xl">
          <p className="text-label mb-4 flex items-center gap-3 text-[0.72rem] text-[var(--mustard)]">
            <span className="h-px w-8 bg-[var(--mustard)]" />
            Sadržaj kuće
          </p>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[0.92] text-[#FBF5E6]">
            Sve što treba
            <br />
            za opušten odmor
          </h2>
        </div>

        <div data-reveal-group className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
          {AMENITIES.map((a) => (
            <div key={a.label} data-reveal-item className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#F5EAD0]/10">
                <a.icon className="h-7 w-7 text-[var(--mustard)]" />
              </div>
              <div>
                <p className="font-display text-lg tracking-wide text-[#FBF5E6]">{a.label}</p>
                <p className="text-sm text-[#B9CFCC]">{a.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
