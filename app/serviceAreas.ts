// Per-state service-area content for the /service-area/[state] pages.
// Order mirrors site.states so the home-page pills map cleanly.

export type ServiceArea = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  cities: string[];
  image: string;
};

export const stateSlug = (name: string) =>
  name.toLowerCase().replace(/\s+/g, "-");

export const serviceAreas: ServiceArea[] = [
  {
    slug: "tennessee",
    name: "Tennessee",
    tagline:
      "Our home state — licensed, bonded, and insured moving, grading, and setup across East Tennessee and beyond.",
    intro:
      "Mountain Movers is based in Newport, Tennessee, right in the heart of the state we know best. From the Smokies to the Cumberland Plateau, we move single-wides, double-wides, and modular sections — then grade the pad and set the home level, anchored, and ready for inspection.",
    cities: [
      "Knoxville",
      "Chattanooga",
      "Sevierville",
      "Newport",
      "Morristown",
      "Gatlinburg",
    ],
    image: "/photos/stock-smokies-valley.jpg",
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    tagline:
      "A second home base for our crew — moving and setting homes across Western North Carolina.",
    intro:
      "Just over the mountains from Newport, Western North Carolina is one of our busiest service areas. We handle the permits, route planning, grade work, and the set — every move surveyed in advance and escorted on the road.",
    cities: [
      "Asheville",
      "Hendersonville",
      "Boone",
      "Waynesville",
      "Marion",
      "Sylva",
    ],
    image: "/photos/stock-blue-ridge-dusk.jpg",
  },
];

// Approximate coordinates for the service-area map on the home page.
// TODO: swap for a real list of towns where homes have been placed, once
// the owners provide it — then relabel the map "Homes we've placed".
export const cityCoords: Record<string, [lat: number, lng: number]> = {
  "Tennessee/Knoxville": [35.96, -83.92],
  "Tennessee/Chattanooga": [35.05, -85.31],
  "Tennessee/Sevierville": [35.87, -83.56],
  "Tennessee/Newport": [35.97, -83.19],
  "Tennessee/Morristown": [36.21, -83.29],
  "Tennessee/Gatlinburg": [35.71, -83.51],
  "North Carolina/Asheville": [35.6, -82.55],
  "North Carolina/Hendersonville": [35.32, -82.46],
  "North Carolina/Boone": [36.22, -81.67],
  "North Carolina/Waynesville": [35.49, -82.99],
  "North Carolina/Marion": [35.68, -82.01],
  "North Carolina/Sylva": [35.37, -83.23],
};

export const serviceAreaBySlug = (slug: string) =>
  serviceAreas.find((a) => a.slug === slug);
