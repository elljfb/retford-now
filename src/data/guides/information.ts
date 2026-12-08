import type { Guide } from "../types";

export const informationGuides: Guide[] = [
  {
    section: "information",
    slug: "contact-numbers",
    title: "Useful and emergency numbers for Retford",
    description: "Emergency, NHS, police, council, utility, flood and helpline numbers for Retford residents in one place, plus how to find a defibrillator.",
    intro:
      "The numbers Retford residents need most, in one place. In an emergency, always call 999 first. Numbers were checked in December 2026, but organisations do change them, so if one doesn't work, check the organisation's official website.",
    photo: "policeStation",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Emergencies",
        places: [
          { name: "Police, fire, ambulance or coastguard: 999", detail: "When life is in danger, a crime is happening now, or there's a fire. 112 also works. If you can't speak, call 999 and press 55 when prompted on a mobile." },
          { name: "Gas emergency: 0800 111 999", detail: "If you smell gas or suspect carbon monoxide. Free, 24 hours." },
          { name: "Power cut: 105", detail: "Free from any phone. Connects you to your local electricity network operator." },
          { name: "Environment Agency Floodline: 0345 988 1188", detail: "Flood warnings and advice, 24 hours." },
        ],
      },
      {
        heading: "Health",
        places: [
          { name: "NHS 111", detail: "Urgent medical help that isn't life-threatening, by phone or at 111.nhs.uk. Also for urgent dental and mental health help." },
          { name: "Bassetlaw Hospital (A&E): 01909 500990", detail: "Kilton Hill, Worksop, S81 0BD. The nearest emergency department, open 24 hours." },
          { name: "Kingfisher Family Practice: 01777 702381", detail: "Retford Primary Care Centre, North Road. For other practices, use the NHS GP finder." },
          { name: "Samaritans: 116 123", detail: "Free, 24 hours, for anyone struggling to cope." },
        ],
      },
      {
        heading: "Police and community safety",
        places: [
          { name: "Nottinghamshire Police non-emergency: 101", detail: "For crimes that have already happened or general police enquiries. You can also report online through the Nottinghamshire Police website." },
          { name: "Crimestoppers: 0800 555 111", detail: "Report crime anonymously." },
        ],
      },
      {
        heading: "Councils",
        places: [
          { name: "Bassetlaw District Council: 01909 533533", detail: "Bins, council tax, benefits, housing, planning, parking, parks and markets. Email customer.services@bassetlaw.gov.uk." },
          { name: "Nottinghamshire County Council: 0300 500 80 80", detail: "Schools, roads and potholes, street lights, social care, libraries, the recycling centre and bus passes." },
        ],
      },
      {
        heading: "Roads and transport",
        places: [
          { name: "National Highways: 0300 123 5000", detail: "Incidents and problems on the A1." },
          { name: "Retford Bus Station", detail: "Staffed Monday to Saturday, 7am to 7pm. For journey planning, use bustimes.org or Traveline." },
          { name: "National Rail enquiries", detail: "Live train times at nationalrail.co.uk." },
        ],
      },
      {
        heading: "Local venues",
        places: [
          { name: "Retford Leisure Centre: 01777 706500", detail: "Old Hall Drive, DN22 7EA." },
          { name: "Idle Valley Nature Reserve: 01777 858245", detail: "Visitor centre, off North Road, DN22 8RQ." },
        ],
      },
      {
        heading: "Defibrillators (AEDs)",
        paragraphs: [
          "Public-access defibrillators are installed at many locations around Retford, including some shops, pubs, sports clubs and community buildings. In an emergency, don't waste time searching for one. Call 999 and start CPR; the call handler can tell you where the nearest registered defibrillator is and give you the code for its cabinet.",
          "The national defibrillator network, The Circuit, holds the register used by ambulance services. If your organisation has an AED, register it there so it can be found. The British Heart Foundation's free RevivR course teaches CPR in about 15 minutes online.",
        ],
      },
    ],
    sources: [
      { label: "NHS 111", url: "https://111.nhs.uk/" },
      { label: "Nottinghamshire Police", url: "https://www.nottinghamshire.police.uk/" },
      { label: "Bassetlaw District Council: contact us", url: "https://www.bassetlaw.gov.uk/" },
      { label: "The Circuit: national defibrillator network", url: "https://www.thecircuit.uk/" },
      { label: "British Heart Foundation: RevivR", url: "https://www.bhf.org.uk/revivr" },
    ],
  },
  {
    section: "information",
    slug: "council-services",
    title: "Council services in Retford: who does what",
    description: "Which council runs which service in Retford: Bassetlaw District Council, Nottinghamshire County Council and the Charter Trustees explained.",
    intro:
      "Retford has two councils, and knowing which one to contact saves a lot of frustration. Bins are the district; potholes are the county. Retford has no town council, but it does have Charter Trustees and a mayor. Here's the breakdown.",
    photo: "townHall",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Bassetlaw District Council",
        paragraphs: [
          "Bassetlaw was created in 1974 by merging the Borough of East Retford with Worksop and the surrounding rural districts. Its main offices are at Queen's Buildings in Worksop. Call 01909 533533 or use the online forms.",
        ],
        list: [
          "Bin collections, recycling and garden waste.",
          "Council tax collection, housing benefit and council tax support.",
          "Council housing, housing advice and homelessness.",
          "Planning applications and building control.",
          "Environmental health: food hygiene, noise, pests and pollution.",
          "Licensing: alcohol, taxis and events.",
          "Council car parks and parking enforcement in them.",
          "Parks and open spaces, including King's Park.",
          "Retford Market.",
          "Bassetlaw Museum and leisure centres.",
          "Elections and the electoral register.",
        ],
      },
      {
        heading: "Nottinghamshire County Council",
        paragraphs: [
          "The county council covers bigger, county-wide services. Call 0300 500 80 80 or use its online reporting tools.",
        ],
        list: [
          "Schools, admissions and school transport.",
          "Roads, pavements, potholes, street lights, gritting and on-street parking.",
          "Adult social care and children's services.",
          "Libraries, delivered through Inspire, including Retford Library.",
          "Household waste recycling centres, including Hallcroft Road.",
          "Public rights of way and footpaths.",
          "Bus passes, concessionary travel and bus information.",
          "Births, deaths and marriages registration.",
          "Trading Standards.",
          "Flood risk management as the lead local flood authority.",
        ],
      },
      {
        heading: "The Charter Trustees and the mayor",
        paragraphs: [
          "Because Retford has no parish or town council, the district councillors for the Retford wards act as the East Retford Charter Trustees. They keep the town's civic traditions alive, elect the Mayor of Retford each year and celebrate Charter Day on the May Day bank holiday. The mayor carries out ceremonial duties at events such as Remembrance Sunday and the Christmas lights switch-on.",
        ],
      },
      {
        heading: "Other organisations",
        list: [
          "Nottinghamshire Police: 101 for non-emergencies, or report online.",
          "Environment Agency: main river flooding, including the River Idle. Floodline: 0345 988 1188.",
          "National Highways: the A1 trunk road.",
          "Canal & River Trust: the Chesterfield Canal and its towpath.",
          "NHS: GP registration, hospitals and NHS 111.",
        ],
      },
      {
        heading: "Making a report or complaint that gets results",
        list: [
          "Use the right council's online form where one exists. It goes straight to the service.",
          "Give an exact location (a street name plus a landmark, or a what3words reference) and a photo.",
          "Keep the reference number and note the date.",
          "If you're not happy with the response, use the council's formal complaints process. After that, you can go to the Local Government and Social Care Ombudsman.",
          "Your district and county councillors can help with stuck issues. Find them on each council's website.",
        ],
      },
    ],
    sources: [
      { label: "Bassetlaw District Council", url: "https://www.bassetlaw.gov.uk/" },
      { label: "Nottinghamshire County Council", url: "https://www.nottinghamshire.gov.uk/" },
      { label: "East Retford Charter Trustees", url: "https://eastretfordchartertrustees.co.uk/" },
      { label: "Local Government and Social Care Ombudsman", url: "https://www.lgo.org.uk/" },
    ],
  },
  {
    section: "information",
    slug: "libraries",
    title: "Retford Library: services, history and what's on",
    description: "A guide to Retford Library on Churchgate, the Denman Library: borrowing, e-books, computers, children's activities, events and its history.",
    intro:
      "Retford Library on Churchgate is one of the town's best free resources, and one of its most attractive buildings. It's run by Inspire, the charity that delivers library services for Nottinghamshire County Council.",
    photo: "churchgate",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The Denman Library",
        paragraphs: [
          "The library occupies a Georgian house on Churchgate that Thomas Hercy Denman gave to the people of Retford in 1926 for use as a public library, which is why many locals still call it the Denman Library. It celebrated its 90th birthday in 2017, and in 2022 Inspire unveiled a blue plaque in Denman's honour.",
          "The building closed for an extensive refurbishment and reopened on 24 August 2020, with improved signage from Churchgate, easier-to-browse shelving and refreshed spaces.",
        ],
      },
      {
        heading: "What you can do there",
        list: [
          "Borrow books, audiobooks and large-print titles. Membership is free for anyone who lives, works or studies in Nottinghamshire.",
          "Download e-books, e-audiobooks, e-magazines and newspapers free with your library card.",
          "Use the public computers and free Wi-Fi, and print, copy or scan documents (small charges apply).",
          "Join children's activities such as rhyme times and story sessions, and the Summer Reading Challenge in the school holidays.",
          "Attend talks and events. Recent examples include heritage talks such as one on the architecture of the Chesterfield Canal, and creative workshops.",
          "Research local and family history with staff help and access to online resources.",
          "See exhibitions, including work by local artists.",
        ],
      },
      {
        heading: "Opening hours and joining",
        paragraphs: [
          "Opening hours vary by day and change occasionally, so check Inspire's Retford Library page before you go. You can join online or in person; bring something with your name and address if you have it.",
        ],
      },
      {
        heading: "Other libraries nearby",
        paragraphs: [
          "Worksop Library is the largest in Bassetlaw, and Inspire's mobile and community services reach some villages. Your Nottinghamshire library card works at any Inspire library, and you can reserve items from across the county to collect in Retford.",
        ],
      },
    ],
    sources: [
      { label: "Inspire: Retford Library", url: "https://www.inspireculture.org.uk/reading-information/find-a-library/retford-library/" },
      { label: "Inspire: Retford Library blue plaque", url: "https://www.inspireculture.org.uk/be-inspired/news/2022/07/29/retford-library-receive-blue-plaque-in-honour-of-mr-thomas-hercy-denman/" },
    ],
  },
  {
    section: "information",
    slug: "local-weather",
    title: "Weather and flooding in Retford",
    description: "Retford's climate, River Idle flood history from 2007 to Storm Babet in 2023, how to get flood warnings and check river levels, and what to do in a flood.",
    intro:
      "Retford's weather is mostly unremarkable, but its river isn't. The town sits in the shallow valley of the River Idle, and flooding is the local weather risk that matters most. This guide covers the climate, recent floods and how to stay informed.",
    photo: "kingsParkRiver",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The climate",
        paragraphs: [
          "Retford lies about 18m above sea level in one of the drier parts of England, sheltered by the Pennines to the west. The average annual temperature is around 10°C and annual rainfall averages roughly 685mm, well below the UK average. Summers are generally mild and pleasant; winters bring frosts and occasional snow, and fog can settle in the river valley.",
          "For a forecast, use the Met Office, which has a dedicated Retford forecast page.",
        ],
      },
      {
        heading: "A history of flooding",
        paragraphs: [
          "The Idle has a wide floodplain, and Retford has flooded throughout its history, with recorded floods in 1775, 1795, 1857, 1872, 1886, 1922 and 1930. The low-lying Hardmoors area beside the river at Ordsall was reputedly named for its tendency to flood and freeze. Dutch engineers under Cornelius Vermuyden drained much of the lower Idle valley in the 17th century, but the river still responds quickly to heavy rain.",
          "In recent years flooding has become more frequent:",
        ],
        list: [
          "27 June 2007: severe summer flooding, including King's Park.",
          "November 2019: widespread flooding across north Nottinghamshire.",
          "March 2020: 31 properties affected.",
          "January 2021: further flooding.",
          "October 2023, Storm Babet: around 200 homes evacuated. The river reached 1.79m at the Ordsall gauge on 22 October, its highest recorded level.",
        ],
      },
      {
        heading: "Get flood warnings",
        list: [
          "Sign up for free Environment Agency flood warnings by phone, text or email at GOV.UK, or call Floodline on 0345 988 1188.",
          "Check live river levels on GOV.UK. The Ordsall gauge on the Idle is the key one for Retford.",
          "Check the long-term flood risk for any address before buying or renting.",
          "Follow Bassetlaw District Council and Nottinghamshire County Council on social media during severe weather for local updates.",
        ],
      },
      {
        heading: "If flooding is forecast",
        list: [
          "Move valuables, documents and medicines upstairs or up high.",
          "Know how to turn off your gas, electricity and water.",
          "Move cars to higher ground away from the river.",
          "Never walk or drive through floodwater. Just 30cm of moving water can float a car.",
          "Check on elderly or vulnerable neighbours.",
          "If life is at risk, call 999.",
        ],
      },
      {
        heading: "After a flood",
        paragraphs: [
          "Contact your insurer as soon as possible, and photograph the damage before cleaning up. Report flooding of homes and roads to Nottinghamshire County Council, the lead local flood authority, which investigates significant flooding. Bassetlaw District Council can advise on support such as grants that may be available after major events. The national Flood Re scheme helps many households get affordable flood insurance.",
        ],
      },
    ],
    sources: [
      { label: "GOV.UK: sign up for flood warnings", url: "https://www.gov.uk/sign-up-for-flood-warnings" },
      { label: "GOV.UK: check river levels", url: "https://check-for-flooding.service.gov.uk/river-and-sea-levels" },
      { label: "GOV.UK: check long-term flood risk", url: "https://www.gov.uk/check-long-term-flood-risk" },
      { label: "Met Office: forecast", url: "https://www.metoffice.gov.uk/weather/forecast/" },
      { label: "Flood Re", url: "https://www.floodre.co.uk/" },
    ],
  },
];
