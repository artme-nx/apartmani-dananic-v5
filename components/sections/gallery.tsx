import { DuotonePhoto } from "@/components/duotone-photo";
import { PHOTO_IDS, unsplashUrl } from "@/lib/photos";

const IMAGES: { id: string; alt: string; tone: "teal" | "terracotta"; big?: boolean }[] = [
  { id: PHOTO_IDS.coastalTown, alt: "Utvrđena obalna varoš, ilustrativna fotografija", tone: "teal", big: true },
  { id: PHOTO_IDS.stoneRoofs, alt: "Kamene kuće s crijepom, dalmatinska arhitektura", tone: "terracotta" },
  { id: PHOTO_IDS.marinaSunset, alt: "Marina s brodicama u sumrak", tone: "teal" },
  { id: PHOTO_IDS.terraceTable, alt: "Terasa sa stolom i stolicama", tone: "terracotta" },
  { id: PHOTO_IDS.narrowStreet, alt: "Uska kamena ulica starog jezgra", tone: "teal" },
  { id: PHOTO_IDS.balconyOceanView, alt: "Balkon s pogledom na otvoreno more", tone: "terracotta" },
  { id: PHOTO_IDS.hillsideTown, alt: "Obalno mjesto na brežuljku", tone: "teal" },
  { id: PHOTO_IDS.benchByWater, alt: "Stol uz samu obalu", tone: "terracotta" },
];

export function Gallery() {
  return (
    <section id="galerija" className="relative bg-[var(--muted)] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div data-reveal className="mb-12 max-w-2xl">
          <p className="text-label mb-4 flex items-center gap-3 text-[0.72rem] text-[var(--terracotta)]">
            <span className="h-px w-8 bg-[var(--terracotta)]" />
            Galerija
          </p>
          <h2 className="font-display text-[clamp(2.4rem,6vw,4rem)] leading-[0.92] text-[var(--foreground)]">
            Jadran u
            <br />
            razglednicama
          </h2>
          <p className="mt-4 text-sm text-[var(--muted-foreground)]">
            Ilustrativne fotografije dalmatinske obale — atmosfera kraja u
            kojem se nalaze Apartmani Dananić.
          </p>
        </div>

        <div data-reveal-group className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {IMAGES.map((img) => (
            <div
              key={img.id}
              data-reveal-item
              className={`overflow-hidden rounded-md border-4 border-[var(--card)] shadow-[6px_8px_0_rgba(32,48,43,0.1)] ${
                img.big ? "col-span-2 row-span-2" : ""
              }`}
            >
              <DuotonePhoto
                src={unsplashUrl(img.id, img.big ? 1200 : 700, img.big ? 1200 : 700)}
                alt={img.alt}
                tone={img.tone}
                className="aspect-square w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
