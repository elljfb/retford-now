import type { PhotoKey } from "./photos";
import { exploreGuides } from "./guides/explore";
import { livingGuides } from "./guides/living";
import { visitGuides } from "./guides/visit";
import { townGuides } from "./guides/town-guide";
import { historyGuides } from "./guides/history";
import { informationGuides } from "./guides/information";

export const SITE_NAME = "Retford Now";
export const SITE_URL = "https://retfordnow.com";
export const CONTACT_EMAIL = "hello@retfordnow.com";

export interface Section {
  title: string;
  shortTitle: string;
  slug: string;
  description: string;
  icon: string;
  photo: PhotoKey;
  intro: string[];
}

export const sections: Section[] = [
  {
    title: "Explore Retford",
    shortTitle: "Explore",
    slug: "explore",
    description: "Parks, canal walks, the nature reserve, the museum and days out in and around town.",
    icon: "↗",
    photo: "kingsPark",
    intro: [
      "Retford doesn't have one big headline attraction, and that's part of its charm. What it has is a good spread of smaller places that add up to a full day: an award-winning park split by the River Idle, a canal towpath you can follow for miles, a free museum in a Georgian merchant's house and, a short drive north, one of the largest nature reserves in the East Midlands.",
      "These guides cover the places locals actually use, with what to expect when you get there, how long to allow and how they fit together. Most are walkable from the Market Square; the ones that aren't say so.",
    ],
  },
  {
    title: "Living in Retford",
    shortTitle: "Living",
    slug: "living",
    description: "Neighbourhoods, schools, healthcare, bins, sport and community life for residents and newcomers.",
    icon: "⌂",
    photo: "brackenLane",
    intro: [
      "Retford is a town of around 24,000 people in the Bassetlaw district of north Nottinghamshire. It's big enough to have two secondary schools, a hospital, a leisure centre with a pool and a mainline railway station, and small enough that you'll bump into people you know on Carolgate.",
      "If you're thinking of moving here, or you've just arrived, these guides explain how the town fits together: which areas are which, who runs what, where you register with a GP and what goes in which bin.",
    ],
  },
  {
    title: "Visit Retford",
    shortTitle: "Visit",
    slug: "visit",
    description: "Getting here, parking, market days, where to stay and ready-made itineraries for a day or a weekend.",
    icon: "⌖",
    photo: "station",
    intro: [
      "Retford is unusually easy to reach for a market town. It sits on the East Coast Main Line, with direct trains from London King's Cross in around an hour and a half, and the A1 passes just west of town. Once you're here, almost everything worth seeing in the centre is within a ten-minute walk of the Market Square.",
      "Start with the market: Thursdays and Saturdays are the liveliest days, and the third Saturday of the month brings the farmers' and craft markets too. These guides cover the practical side of a visit, from car parks to accommodation, plus itineraries you can follow as they are.",
    ],
  },
  {
    title: "What's in Retford",
    shortTitle: "Town guide",
    slug: "town-guide",
    description: "The town centre, independent shops, cafés, restaurants, pubs and takeaways.",
    icon: "✳",
    photo: "carolgate",
    intro: [
      "Retford's centre is built around a large Georgian market square, with Carolgate, Bridgegate, Grove Street, Churchgate and Chapelgate running off it. Between them they hold most of the town's shops, cafés, pubs and restaurants, and a surprising number are independent and family-run.",
      "These guides name names: the places that are trading now, where to find them and what they're like. The food and drink guides are checked against the Food Standards Agency register, so every business listed is one that was registered and trading when I last checked.",
    ],
  },
  {
    title: "History & heritage",
    shortTitle: "History",
    slug: "history",
    description: "Charters, almshouses, a Russian cannon, the canal, the railway and the Mayflower story.",
    icon: "◷",
    photo: "townHall",
    intro: [
      "Retford appears in the Domesday Book as Redforde, and by tradition was made a borough in 1105. Since then it has survived a fire that destroyed most of the town in 1528, outbreaks of plague, and the arrival of the Great North Road, the Chesterfield Canal and the railway, each of which reshaped it.",
      "A lot of that history is still visible if you know where to look, from the Broad Stone in the Market Square to a cannon captured in the Crimean War. These guides tell those stories and point to the archives and listings behind them.",
    ],
  },
  {
    title: "Useful information",
    shortTitle: "Information",
    slug: "information",
    description: "Emergency and useful numbers, council services, the library and flood information.",
    icon: "＋",
    photo: "policeStation",
    intro: [
      "Retford has two layers of local government, Bassetlaw District Council and Nottinghamshire County Council, plus NHS services split between Retford, Worksop and Doncaster. Knowing who does what saves a lot of time when something needs sorting.",
      "These pages collect the numbers, addresses and services residents look up most often. Where something changes regularly, such as bin days or bus times, I link straight to the official source.",
    ],
  },
];

export type { Place, GuideSection, Guide } from "./types";
import type { Guide } from "./types";

export const guides: Guide[] = [
  ...exploreGuides,
  ...livingGuides,
  ...visitGuides,
  ...townGuides,
  ...historyGuides,
  ...informationGuides,
];

export function getSection(slug: string) {
  return sections.find((section) => section.slug === slug);
}

export function getGuidesForSection(slug: string) {
  return guides.filter((guide) => guide.section === slug);
}

export function getGuide(path: string) {
  return guides.find((guide) => `${guide.section}/${guide.slug}` === path);
}

export function wordCount(guide: Guide) {
  const text = [
    guide.intro,
    ...guide.sections.flatMap((s) => [
      ...(s.paragraphs ?? []),
      ...(s.list ?? []),
      ...(s.places ?? []).map((p) => `${p.name} ${p.detail}`),
      s.tip ?? "",
    ]),
    ...(guide.faqs ?? []).flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

export function readTime(guide: Guide) {
  return `${Math.max(2, Math.round(wordCount(guide) / 220))} min read`;
}
