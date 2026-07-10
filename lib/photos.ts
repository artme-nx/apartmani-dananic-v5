// Curated real Unsplash photography (verified non-premium, images.unsplash.com CDN).
// These are generic Adriatic/Dalmatian coast stock photos — NOT photos of the
// client's actual property — used for atmosphere. Duotone color treatment is
// applied at render time via <DuotonePhoto> to match the retro travel-poster
// palette rather than showing full-color realism.
//
// IDs only here; use `unsplashUrl(id, w, h)` at the call site so the server
// delivers an image already cropped (entropy-weighted) to the exact aspect
// ratio the layout needs — letting the browser's own object-fit:cover crop
// a wide landscape shot into a tall box discards the actual subject.

export const PHOTO_IDS = {
  coastalTown: "1414862625453-d87604a607e4", // walled old-town peninsula, red rooftops, marina
  terraceTable: "1662986370543-0316a0be9c2e", // terrace table & chairs, sea air
  balconyPlants: "1747389305146-40992888976e", // balconies overflowing with potted plants
  balconyOceanView: "1767882360203-c72834c0e364", // balcony chairs facing open water
  benchByWater: "1498503182468-3b51cbb6cb24", // dining table close to the waterline
  stoneRoofs: "1761382799989-c412d7424ca7", // stone buildings, red tile roofs
  narrowStreet: "1782813632787-4322b5258557", // narrow old Dalmatian stone street
  marinaSunset: "1703728843356-515de7a3b134", // small harbour, boats at sunset
  beachUmbrellas: "1513849227832-b9786632d98e", // beach umbrellas from above
  hillsideTown: "1660588566087-6fcd2ba2879a", // coastal town on a hillside
  waterfrontAerial: "1502542210750-7c978b400449", // aerial view of waterfront buildings
} as const;

export function unsplashUrl(id: string, w: number, h: number) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=entropy&w=${w}&h=${h}&q=80`;
}
