/** Simplified SVG districts (viewBox 0 0 420 320) */
export type DistrictShape = {
  id: string;
  label: string;
  /** Short line: dates, promises, when you were together */
  memoryQuote: string;
  path: string;
  /** Flat [x,y,...] polygon for Pixi (same geometry as `path`) */
  poly: number[];
};

export const DISTRICT_SHAPES: DistrictShape[] = [
  {
    id: "foundation",
    label: "Foundation",
    memoryQuote:
      "We swore we would begin from bedrock and keep every promise we scratched in stone.",
    path: "M 60 200 L 120 140 L 180 180 L 120 240 Z",
    poly: [60, 200, 120, 140, 180, 180, 120, 240],
  },
  {
    id: "signmakers",
    label: "Signmakers",
    memoryQuote:
      "You tried three names in chalk before we chose the one that felt like home.",
    path: "M 180 120 L 260 100 L 280 160 L 200 180 Z",
    poly: [180, 120, 260, 100, 280, 160, 200, 180],
  },
  {
    id: "market",
    label: "Market",
    memoryQuote:
      "Sunday mornings: two coffees, one croissant, and the date we pretended was every week.",
    path: "M 120 240 L 200 180 L 260 220 L 180 280 Z",
    poly: [120, 240, 200, 180, 260, 220, 180, 280],
  },
  {
    id: "postoffice",
    label: "Post",
    memoryQuote:
      "You said you would write when you landed. I still check the box like a promise is postage.",
    path: "M 260 100 L 340 80 L 360 140 L 280 160 Z",
    poly: [260, 100, 340, 80, 360, 140, 280, 160],
  },
  {
    id: "clocktower",
    label: "Clock Tower",
    memoryQuote:
      "We set a time and broke it on purpose, kissing through the chime like rules were for other people.",
    path: "M 300 180 L 380 160 L 400 240 L 320 260 Z",
    poly: [300, 180, 380, 160, 400, 240, 320, 260],
  },
  {
    id: "lanterns",
    label: "Lanterns",
    memoryQuote:
      "You said amber light flatters the truth. I believed you, and the street believed us.",
    path: "M 80 260 L 160 240 L 180 300 L 100 320 Z",
    poly: [80, 260, 160, 240, 180, 300, 100, 320],
  },
  {
    id: "neighborhood",
    label: "Neighborhood",
    memoryQuote:
      "We walked past painted doors and chose one porch step to call ours until dusk.",
    path: "M 200 280 L 300 260 L 320 310 L 220 320 Z",
    poly: [200, 280, 300, 260, 320, 310, 220, 320],
  },
  {
    id: "tailors",
    label: "Tailors",
    memoryQuote:
      "You pinned the cuff and promised a fitting day that never needed a receipt.",
    path: "M 320 260 L 400 240 L 420 300 L 340 310 Z",
    poly: [320, 260, 400, 240, 420, 300, 340, 310],
  },
  {
    id: "belltower",
    label: "Bell Tower",
    memoryQuote:
      "We said meet at the first ring, or the second if the stairs won. I ran.",
    path: "M 340 80 L 410 60 L 420 120 L 360 140 Z",
    poly: [340, 80, 410, 60, 420, 120, 360, 140],
  },
  {
    id: "architect",
    label: "Architect",
    memoryQuote:
      "On a napkin you drew a spire and swore we would live inside the ink before the mortar.",
    path: "M 200 140 L 280 120 L 300 200 L 220 220 Z",
    poly: [200, 140, 280, 120, 300, 200, 220, 220],
  },
];

/** Polygon centroid for placing icons */
export function districtCentroid(poly: number[]): { x: number; y: number } {
  let sx = 0;
  let sy = 0;
  const n = poly.length / 2;
  for (let i = 0; i < poly.length; i += 2) {
    sx += poly[i];
    sy += poly[i + 1];
  }
  return { x: sx / n, y: sy / n };
}
