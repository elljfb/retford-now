import { additionalGuides } from "./additional-guides";

export const sections = [
  {
    title: "Explore Retford",
    shortTitle: "Explore",
    slug: "explore",
    description:
      "Find places to walk, local attractions and ways to spend a day in and around town.",
    icon: "↗",
  },
  {
    title: "Living in Retford",
    shortTitle: "Living",
    slug: "living",
    description:
      "Get a feel for everyday life, from getting around to finding local services.",
    icon: "⌂",
  },
  {
    title: "Visit Retford",
    shortTitle: "Visit",
    slug: "visit",
    description:
      "Plan a visit with practical transport, parking and market-town tips.",
    icon: "⌖",
  },
  {
    title: "What's in Retford",
    shortTitle: "Town guide",
    slug: "town-guide",
    description:
      "Discover the town centre, places to eat, shops and useful local facilities.",
    icon: "✳",
  },
  {
    title: "History & heritage",
    shortTitle: "History",
    slug: "history",
    description:
      "Explore the stories, streets and landmarks that have shaped Retford.",
    icon: "◷",
  },
  {
    title: "Useful information",
    shortTitle: "Information",
    slug: "information",
    description:
      "A starting point for everyday information and trusted local services.",
    icon: "＋",
  },
];

export interface Guide {
  slug: string;
  section: string;
  title: string;
  description: string;
  intro: string;
  readTime: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  source?: { label: string; url: string };
  note?: string;
}

const starterGuides: Guide[] = [
  {
    slug: "things-to-do",
    section: "explore",
    title: "Things to do in Retford",
    description:
      "A relaxed guide to Retford's parks, heritage, independent town centre and nearby countryside.",
    intro:
      "Retford is a good-sized market town with a walkable centre and easy access to green space. You can make a day of it without a packed itinerary: start around the market square, take in a park or canal-side walk, then leave time to browse the town.",
    readTime: "5 min read",
    sections: [
      {
        heading: "Start in the town centre",
        paragraphs: [
          "The historic centre is compact enough to explore on foot. Look around the market place and the streets leading off it, where civic buildings, shops and everyday town life sit close together. The weekly market is a natural anchor for a visit; check current market days before travelling, as arrangements can change.",
          "If you are arriving by train, the station is within walking distance of the centre. Allow a little extra time to find your bearings and enjoy the streets rather than treating the town as a quick stop.",
        ],
      },
      {
        heading: "Make time for the outdoors",
        paragraphs: [
          "King's Park offers a leafy change of pace close to the centre. For a longer walk, the Chesterfield Canal provides a level waterside route and a different view of the area's industrial heritage. Choose a distance to suit your group and check access and route conditions before setting off.",
        ],
        list: [
          "A short town-centre wander and a break in King's Park.",
          "A canal towpath walk, with a café or pub stop planned around your route.",
          "A visit to Bassetlaw Museum for local history and exhibitions; confirm opening details in advance.",
        ],
      },
      {
        heading: "A simple day plan",
        paragraphs: [
          "For a first visit, arrive in the morning, explore the centre and market if it is running, then have lunch locally. Spend the afternoon in King's Park or head out towards the canal. This leaves room to adjust for the weather and for the opening times of indoor attractions.",
        ],
      },
      {
        heading: "Before you go",
        paragraphs: [
          "Retford's attractions are spread between the centre and surrounding area, so check the walking distance for each stop. Opening hours, market arrangements and public transport timetables can change; confirm them with the relevant venue or operator on the day.",
        ],
      },
    ],
    note: "This guide is a starting point, not a live timetable or opening-hours listing.",
  },
  {
    slug: "kings-park",
    section: "explore",
    title: "King's Park",
    description:
      "A practical introduction to Retford's central park and how to include it in a day out.",
    intro:
      "King's Park is one of the easiest places to build into a visit to Retford: it is close to the town centre, gives you room for a slower walk and makes a useful pause between town-centre stops.",
    readTime: "3 min read",
    sections: [
      {
        heading: "What to expect",
        paragraphs: [
          "Think of the park as a relaxed green-space stop rather than a full-day attraction. It works well for a short stroll, a quiet break or some time outdoors with children. Facilities and activities may vary, so check local council information if you are planning around a particular feature.",
        ],
      },
      {
        heading: "Making a visit",
        paragraphs: [
          "Pair the park with the market place, local shops or a museum visit for an easy half-day itinerary. If you are walking from the station, follow a map and allow time for the route through the centre.",
          "Parks can be affected by weather, maintenance and seasonal conditions. If step-free access, toilets or play facilities are essential to your visit, confirm the latest details with Bassetlaw District Council before setting out.",
        ],
      },
    ],
    source: {
      label: "Bassetlaw District Council",
      url: "https://www.bassetlaw.gov.uk/parks-and-open-spaces/kings-park/",
    },
  },
  {
    slug: "chesterfield-canal",
    section: "explore",
    title: "Walking the Chesterfield Canal near Retford",
    description:
      "Plan an unhurried waterside walk and find reliable information before you set off.",
    intro:
      "The Chesterfield Canal brings a quieter, waterside side of the area into reach from Retford. Its towpath is a rewarding choice for walkers who want open views and a sense of the canal's working past, but it is worth planning your route rather than assuming every stretch has the same surface or access.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Choose your route first",
        paragraphs: [
          "Decide how long you want to be out and identify your start and finish points before leaving. A linear walk needs a return plan, whether that is retracing your steps or checking a suitable bus or lift. Use the canal trust's current route information for access points and any notices.",
        ],
      },
      {
        heading: "What to bring",
        list: [
          "Comfortable shoes suitable for potentially muddy or uneven paths.",
          "Water and weather-appropriate layers; exposed towpath sections can feel different from town streets.",
          "A charged phone and an offline or printed route if mobile coverage is uncertain.",
          "A plan for dogs, mobility needs and any gates or surfaces along your chosen stretch.",
        ],
        paragraphs: [
          "Towpaths are shared spaces. Keep dogs under control, leave room for other users and follow local signage near boats, locks and private access.",
        ],
      },
      {
        heading: "Canal history",
        paragraphs: [
          "The canal is part of the landscape's industrial story as well as a walking route. Interpretive information and the waterways themselves help explain how canals connected communities and carried goods. The Chesterfield Canal Trust is the best place to check current heritage, restoration and visitor information.",
        ],
      },
    ],
    source: {
      label: "Chesterfield Canal Trust",
      url: "https://chesterfield-canal-trust.org.uk/off-the-water/walking-and-cycling/walk-the-whole-canal/",
    },
  },
  {
    slug: "living-in-retford",
    section: "living",
    title: "Living in Retford",
    description:
      "An even-handed introduction to day-to-day life, local connections and what to research before moving.",
    intro:
      "Retford is a Nottinghamshire market town in Bassetlaw, with a historic centre, rail connections and access to surrounding villages and countryside. Whether it suits you depends on the details that matter in your daily routine: where you work, how you travel, the schools or services you need and the kind of neighbourhood you prefer.",
    readTime: "4 min read",
    sections: [
      {
        heading: "Getting around",
        paragraphs: [
          "The railway station gives the town a useful connection for some journeys, while local bus routes serve parts of the town and surrounding area. Services and journey times change, so test your regular commute at the times you would actually travel. If you rely on a car, compare parking and road access from the specific neighbourhoods you are considering.",
        ],
      },
      {
        heading: "Everyday amenities",
        paragraphs: [
          "The centre has a mix of shops and services, with larger facilities and attractions spread around the wider area. Visit in person on a weekday and at the weekend to get a more realistic sense of what is open, how busy it feels and whether the walk to the places you need works for you.",
        ],
      },
      {
        heading: "Choosing an area",
        paragraphs: [
          "Compare actual addresses rather than relying on a broad label for an area. Check walking routes, public transport, schools, healthcare and flood-risk information for the property itself. For schools, use the official admissions information and check current catchment or application rules directly.",
        ],
      },
      {
        heading: "A useful checklist",
        list: [
          "Try the commute at peak time and check the return journey too.",
          "Walk from a property to the nearest shops, green space and bus stop.",
          "Check council tax, local services and planning information with the relevant authority.",
          "Ask about broadband availability and mobile coverage at the exact address.",
          "Use current official sources for healthcare registration, school places and waste collections.",
        ],
      },
    ],
    note: "This is general orientation, not property, school-placement or travel advice.",
  },
  {
    slug: "getting-to-retford",
    section: "visit",
    title: "How to get to Retford",
    description:
      "Plan a journey by rail, bus or road, with a reminder to check live operator information.",
    intro:
      "Retford is served by rail and road, making it a practical base for exploring Bassetlaw and the surrounding countryside. The best route depends on where you are starting and whether you need to connect onward to a village or attraction.",
    readTime: "3 min read",
    sections: [
      {
        heading: "By train",
        paragraphs: [
          "Retford has a railway station with services on the national network. Check the National Rail journey planner for your travel date, engineering work, accessibility information and the facilities available at the station. Build in time if you need to change trains or continue by bus.",
        ],
      },
      {
        heading: "By bus",
        paragraphs: [
          "Local and regional bus routes connect Retford with nearby settlements, but frequency can vary by route, day and time. Check the operator's current timetable before relying on a connection, especially in the evening or at weekends.",
        ],
      },
      {
        heading: "By car",
        paragraphs: [
          "If driving, decide where you will park before arriving in the centre and check current restrictions and charges. Avoid assuming that a town-centre space will be available at busy times or on market days.",
        ],
      },
    ],
    source: {
      label: "National Rail journey planner",
      url: "https://www.nationalrail.co.uk/journey-planner/",
    },
  },
  {
    slug: "retford-market",
    section: "visit",
    title: "Retford market",
    description:
      "What to know before visiting the market place and how to check the latest market arrangements.",
    intro:
      "Retford's market is part of the town's identity and an easy way to experience the centre at its liveliest. Market days, stall numbers and special events can change, so use current local information to plan around a particular visit.",
    readTime: "3 min read",
    sections: [
      {
        heading: "Make the market part of your visit",
        paragraphs: [
          "Start at the market place, then explore the nearby streets and independent businesses. The compact centre makes it easy to combine a browse with lunch, a coffee or a walk to King's Park.",
          "If you are travelling specifically for a stall, event or product, confirm that it is running before you set off. Public holidays, weather and seasonal events can affect normal arrangements.",
        ],
      },
      {
        heading: "Getting there",
        paragraphs: [
          "The centre is walkable from Retford railway station. Drivers should check current council parking locations, charges and time limits before travelling. Arriving earlier can make it easier to find a space and enjoy the market at a relaxed pace.",
        ],
      },
      {
        heading: "Support local businesses",
        paragraphs: [
          "A market visit can be a good starting point for discovering the wider town centre. Take time to look beyond the stalls: local shops and places to eat are part of what makes a market town worth returning to.",
        ],
      },
    ],
    source: {
      label: "Bassetlaw District Council",
      url: "https://www.bassetlaw.gov.uk/",
    },
  },
  {
    slug: "retford-town-centre",
    section: "town-guide",
    title: "Retford town centre",
    description:
      "Get your bearings around the market place, shops, station and nearby places to pause.",
    intro:
      "Retford's centre is best explored on foot. The market place gives you a natural starting point, with local shops, services and places to eat on the surrounding streets. It is not a huge city-centre shopping district; its appeal is the mix of everyday amenities and historic market-town character.",
    readTime: "3 min read",
    sections: [
      {
        heading: "A simple walking loop",
        paragraphs: [
          "Begin at the market place and take a few of the streets leading off it before heading towards King's Park. From there, return to the centre for a break or continue towards the railway station. Check a current map for the route that best suits your starting point and mobility needs.",
        ],
      },
      {
        heading: "Shopping and places to eat",
        paragraphs: [
          "Opening hours differ between businesses, and smaller independent shops may have shorter or variable hours. If you have a particular destination in mind, check directly before visiting. Leaving space in your plans to browse is often more rewarding than expecting every shop to be open.",
        ],
      },
      {
        heading: "Parking and access",
        paragraphs: [
          "Look up current public car parks, charges, time limits and accessible spaces through Bassetlaw District Council. The station is within walking distance of the centre, though the most suitable route depends on your needs and the weather.",
        ],
      },
    ],
    source: {
      label: "Bassetlaw District Council",
      url: "https://www.bassetlaw.gov.uk/",
    },
  },
  {
    slug: "history-of-retford",
    section: "history",
    title: "A short history of Retford",
    description:
      "An introduction to Retford's market-town roots, civic landmarks and changing connections.",
    intro:
      "Retford's story is visible in the shape of its centre as much as in any single landmark. The town developed as a local centre for trade and civic life, and its streets continue to connect the market place with churches, public buildings, shops and transport links.",
    readTime: "4 min read",
    sections: [
      {
        heading: "A market-town centre",
        paragraphs: [
          "The market place has long been central to Retford's public life. Markets brought together people from the town and surrounding settlements, while the surrounding streets grew to serve trade, administration and daily needs. The town's historic buildings reflect different periods of that growth rather than a single moment in time.",
        ],
      },
      {
        heading: "Railways and canals",
        paragraphs: [
          "The waterways and railways that reached the area reshaped how people and goods moved through north Nottinghamshire. The Chesterfield Canal and Retford's railway connections are reminders that local history is also a story of changing regional networks.",
        ],
      },
      {
        heading: "Look closely while you explore",
        paragraphs: [
          "A useful way to approach local history is to notice how the town works: the relationship between the market place and side streets, the changing age and style of buildings, and the routes leading out towards green space and transport. Bassetlaw Museum and local heritage organisations can add detail and primary sources to that first impression.",
        ],
      },
      {
        heading: "Keep researching",
        paragraphs: [
          "Dates and interpretations deserve careful sourcing. For deeper research, consult Bassetlaw Museum, local archives and heritage organisations rather than relying on unsourced summaries. This introduction is a starting point, not a complete historical account.",
        ],
      },
    ],
    source: {
      label: "Bassetlaw Museum",
      url: "https://www.bassetlawmuseum.org.uk/",
    },
  },
  {
    slug: "useful-local-links",
    section: "information",
    title: "Useful local links",
    description:
      "Go directly to official sources for council services, public transport and local history.",
    intro:
      "Practical details such as bin dates, parking charges and transport timetables can change. Rather than repeat information that may quickly become outdated, use this page to find the organisations best placed to provide current details.",
    readTime: "2 min read",
    sections: [
      {
        heading: "Council and local services",
        paragraphs: [
          "Bassetlaw District Council is the source for district services such as local planning, waste and recycling information, parking and parks. Nottinghamshire County Council provides county-level information including roads, libraries and some transport services.",
        ],
      },
      {
        heading: "Transport and local heritage",
        paragraphs: [
          "Use National Rail for current train journeys and station information. For canal routes, restoration and visitor updates, check the Chesterfield Canal Trust. Bassetlaw Museum is a useful starting point for local history and exhibitions.",
        ],
      },
    ],
    source: {
      label: "Bassetlaw District Council",
      url: "https://www.bassetlaw.gov.uk/",
    },
    note: "For urgent or emergency help, use official emergency-service channels rather than this independent guide.",
  },
];

export const guides: Guide[] = [...starterGuides, ...additionalGuides];

export function getSection(slug: string) {
  return sections.find((section) => section.slug === slug);
}

export function getGuidesForSection(slug: string) {
  return guides.filter((guide) => guide.section === slug);
}
