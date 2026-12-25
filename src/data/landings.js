// SEO landing pages by configuration / property type.
// One entry per page; LandingPage.jsx renders them all in the city-page
// design. Inventory is always filtered live from the project data —
// BHK matching uses the exact same rule as the /projects?bhk= filter
// (config mentions BHK/Bed and the number stands alone), and type pages
// use the recorded project type. Nothing is invented: a page with zero
// matches shows an honest empty state with alternatives.
import { PROJECTS, sortProjects } from "./projects/index.js";

export const LANDINGS = [
  {
    slug: "2-bhk-projects",
    kind: "bhk",
    bhk: 2,
    label: "2 BHK Projects",
    h1a: "ATS 2 BHK Projects",
    h1b: "Flats & Residences",
    img: "/images/home-new/cfg-2.webp",
    intro:
      "Compact, functional 2 BHK homes from ATS Group and ATS Homekraft — listed exactly as recorded in each project's configuration.",
  },
  {
    slug: "3-bhk-projects",
    kind: "bhk",
    bhk: 3,
    label: "3 BHK Projects",
    h1a: "ATS 3 BHK Projects",
    h1b: "Flats & Residences",
    img: "/images/home-new/cfg-3.webp",
    intro:
      "Spacious 3 BHK residences from ATS Group and ATS Homekraft — listed exactly as recorded in each project's configuration.",
  },
  {
    slug: "4-bhk-projects",
    kind: "bhk",
    bhk: 4,
    label: "4 BHK Projects",
    h1a: "ATS 4 BHK Projects",
    h1b: "Flats & Residences",
    img: "/images/home-new/cfg-4.webp",
    intro:
      "Expansive 4 BHK residences and villas from ATS Group — listed exactly as recorded in each project's configuration.",
  },
  {
    slug: "5-bhk-projects",
    kind: "bhk",
    bhk: 5,
    label: "5 BHK Projects",
    h1a: "ATS 5 BHK Projects",
    h1b: "Flats & Residences",
    img: "/images/home-new/cfg-lux.webp",
    intro:
      "Large-format 5 BHK residences from ATS Group — listed exactly as recorded in each project's configuration.",
  },
  {
    slug: "residential-projects",
    kind: "type",
    type: "Residential",
    label: "Residential Projects",
    h1a: "ATS Residential Projects",
    h1b: "Homes by ATS Group",
    img: "/images/home-new/hero.webp",
    intro:
      "Every ATS Group and ATS Homekraft residential project on this site — apartments, residences and villas, New Launch first.",
  },
  {
    slug: "commercial-projects",
    kind: "type",
    type: "Commercial",
    label: "Commercial Projects",
    h1a: "ATS Commercial Projects",
    h1b: "Offices, Retail & More",
    img: "/images/home-new/commercial.webp",
    intro:
      "ATS Group commercial projects — office spaces, high-street retail and service apartments, exactly as recorded for each project.",
  },
];

export function landingBySlug(slug) {
  return LANDINGS.find((l) => l.slug === slug) || null;
}

// Same BHK rule as the Projects page filter, so counts always agree.
export function matchesBhk(p, bhk) {
  const config = p.config || "";
  return (
    /BHK|Bed/i.test(config) &&
    new RegExp("(^|[^0-9])" + bhk + "([^0-9]|$)").test(config)
  );
}

export function landingProjects(landing) {
  const list =
    landing.kind === "bhk"
      ? PROJECTS.filter((p) => matchesBhk(p, landing.bhk))
      : PROJECTS.filter((p) => p.type === landing.type);
  return sortProjects(list);
}
