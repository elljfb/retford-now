import type { Guide } from "./site";

type SectionCopy = Guide["sections"][number];

function guide(
  section: string,
  slug: string,
  title: string,
  description: string,
  intro: string,
  sections: SectionCopy[],
  source?: Guide["source"],
): Guide {
  return {
    section,
    slug,
    title,
    description,
    intro,
    readTime: "3 min read",
    sections,
    source,
    note: "Opening times, access, prices and services can change. Confirm current details with the venue or responsible organisation before relying on them.",
  };
}

const council = {
  label: "Bassetlaw District Council",
  url: "https://www.bassetlaw.gov.uk/",
};
const county = {
  label: "Nottinghamshire County Council",
  url: "https://www.nottinghamshire.gov.uk/",
};
const canal = {
  label: "Chesterfield Canal Trust",
  url: "https://www.chesterfield-canal-trust.org.uk/",
};
const museum = {
  label: "Bassetlaw Museum",
  url: "https://www.bassetlawmuseum.org.uk/",
};

export const additionalGuides: Guide[] = [
  guide(
    "explore",
    "attractions",
    "Attractions in Retford",
    "A considered shortlist of heritage, green space and local places to explore in Retford.",
    "Retford's attractions are best approached as a mix of town-centre heritage and outdoor places, rather than a single large visitor complex. A little planning helps you combine the places that interest you without spending the day travelling between them.",
    [
      {
        heading: "Choose the kind of visit you want",
        paragraphs: [
          "For architecture and civic history, start in the centre and pay attention to the market place and surrounding streets. For time outside, King's Park and the nearby canal landscape offer a change of pace. Bassetlaw Museum is a useful indoor option when its current programme and opening arrangements suit your visit.",
        ],
      },
      {
        heading: "Build a practical route",
        paragraphs: [
          "Group stops by location: a town-centre walk can be combined with shops and a meal, while a canal walk needs its own route and return plan. Check walking distances, public transport and access before setting out, particularly if your group includes young children or anyone with limited mobility.",
        ],
      },
      {
        heading: "Check before travelling",
        paragraphs: [
          "Opening hours, events, access arrangements and seasonal facilities are not fixed. Verify these details with the attraction or responsible organisation, and keep an outdoor alternative in mind if the weather changes.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "explore",
    "parks-and-green-spaces",
    "Parks and green spaces in Retford",
    "A guide to planning time outdoors in Retford and checking facilities before you go.",
    "Green space is an important part of a town visit: it gives you somewhere to slow down, stretch your legs and add a quieter stop to a busy day. In Retford, King's Park is a familiar central starting point, while the surrounding countryside and waterways offer longer outings.",
    [
      {
        heading: "A short break in King's Park",
        paragraphs: [
          "The park is close enough to pair with a walk around the centre, a market visit or lunch. Treat it as a flexible pause rather than planning around a particular facility unless you have checked that the feature you need is available.",
        ],
      },
      {
        heading: "For a longer walk",
        paragraphs: [
          "The Chesterfield Canal and paths around the wider area offer options for a longer outdoor visit. Surfaces, gradients, gates and conditions differ from route to route; use current mapping and access information to choose a suitable stretch.",
        ],
      },
      {
        heading: "Be prepared",
        paragraphs: [
          "Check the forecast, daylight and route length. Carry water, wear footwear for the conditions and take litter home. For play equipment, toilets, parking, accessible paths or maintenance notices, consult the relevant council information before travelling.",
        ],
      },
    ],
    council,
  ),
  guide(
    "explore",
    "idle-valley-nature-reserve",
    "Idle Valley Nature Reserve",
    "Plan a nature-focused visit to Idle Valley and check current access and visitor information.",
    "Idle Valley is a nature reserve in the wider Retford area, offering a different kind of day out from the town centre. A reserve visit rewards patience: go to notice the landscape and wildlife rather than expecting a fixed attraction schedule or guaranteed sightings.",
    [
      {
        heading: "Plan around the reserve",
        paragraphs: [
          "Before travelling, check the reserve's own visitor information for current opening arrangements, entrance details, paths, facilities and any temporary restrictions. Do not assume every route is suitable for every mobility need or weather condition.",
        ],
      },
      {
        heading: "A quieter way to explore",
        paragraphs: [
          "Bring binoculars if you have them, keep noise low and give wildlife space. Seasonal changes affect what you may see, and conditions can change quickly on exposed paths. Stay on permitted routes and follow notices from reserve staff.",
        ],
      },
      {
        heading: "Getting there and setting expectations",
        paragraphs: [
          "Check your route and transport options in advance, particularly if you are not driving. Facilities, access and conservation work may change; use the reserve operator's current information rather than relying on an old listing.",
        ],
      },
    ],
    {
      label: "Nottinghamshire Wildlife Trust: Idle Valley",
      url: "https://www.nottinghamshirewildlife.org/nature-reserves/idle-valley",
    },
  ),
  guide(
    "explore",
    "bassetlaw-museum",
    "Bassetlaw Museum",
    "What to consider when planning a museum visit in Retford, from exhibitions to access.",
    "Bassetlaw Museum is a natural stop for visitors who want more context about the town and the wider district. Museums can change exhibitions and opening arrangements, so check the museum's current visitor information before making a special trip.",
    [
      {
        heading: "Make the most of a visit",
        paragraphs: [
          "Allow time to explore the displays rather than treating the museum as a quick tick on a list. A visit can help make sense of the people, industries and places that shaped Bassetlaw, and gives you useful background for exploring the town afterwards.",
        ],
      },
      {
        heading: "Check practical details",
        paragraphs: [
          "Confirm opening times, admission arrangements, current exhibitions, accessibility and any booking requirements directly with the museum. These details can change, especially around public holidays or when exhibitions are being installed.",
        ],
      },
      {
        heading: "Pair it with the town centre",
        paragraphs: [
          "The museum can fit into a broader day that includes the market place, historic streets or King's Park. Check a current map for the route between stops and leave time for breaks.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "explore",
    "historic-buildings",
    "Historic buildings in Retford",
    "How to notice Retford's architecture and research buildings responsibly.",
    "Retford's built character is not limited to one landmark. The town centre rewards a slower look at its mix of public, religious, commercial and domestic buildings, and at the way those streets meet the market place.",
    [
      {
        heading: "Look at the street as a whole",
        paragraphs: [
          "Notice changes in building height, materials, rooflines and the position of doors and windows. A street can preserve layers from different periods even where individual buildings have changed use. This kind of observation is a good starting point, not proof of a building's age.",
        ],
      },
      {
        heading: "Find reliable history",
        paragraphs: [
          "For dates, architects, listed status and original uses, check Historic England records, local archives or museum research. Avoid treating an attractive façade or local anecdote as a verified historical fact.",
        ],
      },
      {
        heading: "Explore respectfully",
        paragraphs: [
          "Many historic buildings are private homes or working premises. Enjoy the architecture from public space, follow signs and do not enter private property. If you are researching a particular building, use published records or ask the relevant archive for guidance.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "explore",
    "walking-routes",
    "Walking routes around Retford",
    "Plan a town-centre stroll, a park visit or a longer canal walk around Retford.",
    "Walking is one of the simplest ways to get a feel for Retford. Choose a route to match your time and energy: a short town-centre loop, a park break or a longer outing that follows the canal or paths on the edge of town.",
    [
      {
        heading: "A short town walk",
        paragraphs: [
          "Use the market place as a starting point, explore nearby streets and add King's Park if you want some green space. Check a map for the best route from your arrival point and allow extra time for crossings, pauses and browsing.",
        ],
      },
      {
        heading: "A longer countryside walk",
        paragraphs: [
          "For a canal or countryside walk, select start and finish points before leaving and plan how you will return. Towpath and field-path conditions vary; check current route information, weather and daylight, and carry a map or offline directions.",
        ],
      },
      {
        heading: "Access and considerate walking",
        paragraphs: [
          "Do not assume a route is step-free because it looks level on a map. Verify surfaces, gates, gradients and rest opportunities for your needs. Share paths, respect private land and keep dogs under control around wildlife and livestock.",
        ],
      },
    ],
    canal,
  ),
  guide(
    "explore",
    "family-days-out",
    "Family days out in Retford",
    "Build a flexible family day around parks, town-centre stops and local heritage.",
    "A successful family day out does not need a packed schedule. Retford's combination of a walkable centre, green space and local heritage makes it possible to keep plans flexible and add breaks when children need them.",
    [
      {
        heading: "Keep the plan simple",
        paragraphs: [
          "Choose one main activity, such as a park visit or museum, then add a short town-centre walk or meal. Check opening arrangements and any age, booking or supervision requirements directly with the venue before setting off.",
        ],
      },
      {
        heading: "Plan for the practical bits",
        paragraphs: [
          "Think about toilets, changing needs, buggy access, food and somewhere to pause. These facilities are not guaranteed at every stop, so verify them in advance and have a backup plan if the weather turns or a venue is closed.",
        ],
      },
      {
        heading: "Make it work for everyone",
        paragraphs: [
          "Keep walking distances realistic and avoid relying on a tight bus connection between activities. If your family needs step-free routes or specific facilities, check route and venue access details rather than assuming they are available.",
        ],
      },
    ],
    council,
  ),
  guide(
    "explore",
    "free-things-to-do",
    "Free things to do in Retford",
    "Enjoy Retford's public spaces and town-centre character without planning a paid attraction.",
    "A day in Retford can be enjoyable without an admission ticket. A walk through the centre, time in a public green space and a self-guided look at local architecture make a low-cost itinerary, although transport and refreshments may still add to the day's cost.",
    [
      {
        heading: "Walk the centre",
        paragraphs: [
          "Explore the market place and nearby streets at your own pace. Look for changes in architecture and the everyday details of a working market town. If a market or event is part of your plan, confirm that it is taking place; public events and stall arrangements can change.",
        ],
      },
      {
        heading: "Spend time outdoors",
        paragraphs: [
          "A stroll in King's Park or along a suitable public section of the canal can add a restorative outdoor stop. Check route conditions and access, and remember that a towpath walk may involve uneven or muddy ground.",
        ],
      },
      {
        heading: "Keep the budget predictable",
        paragraphs: [
          "Check parking and public transport costs before you travel, bring water and pack a snack if appropriate. Some venues offer free entry or events at certain times, but verify current admission information directly rather than assuming it is always free.",
        ],
      },
    ],
    council,
  ),
  guide(
    "explore",
    "places-to-visit-near-retford",
    "Places to visit near Retford",
    "Use Retford as a starting point for exploring Bassetlaw and the surrounding countryside.",
    "Retford sits within a wider district of villages, waterways, heritage and open countryside. Nearby places can make rewarding excursions, but the best choice depends on transport, available time and what is open on the day.",
    [
      {
        heading: "Choose by interest and distance",
        paragraphs: [
          "Start with the type of outing you want: a canal walk, a nature visit, a heritage site or a village stop. Check the actual journey from your starting point rather than relying on a broad idea of what is 'nearby'; rural public transport may be limited or infrequent.",
        ],
      },
      {
        heading: "Build a realistic day",
        paragraphs: [
          "For places outside the centre, check opening days, parking, public access and return travel before leaving. Avoid packing several distant stops into one day unless the journey connections are confirmed.",
        ],
      },
      {
        heading: "Use current local sources",
        paragraphs: [
          "Visitor information from the attraction, local authority or relevant heritage organisation is the best source for access and current arrangements. Weather, conservation work and seasonal hours may affect outdoor destinations.",
        ],
      },
    ],
    canal,
  ),

  guide(
    "living",
    "areas-of-retford",
    "Areas of Retford",
    "Compare neighbourhoods by everyday routes, services and the specific address you are considering.",
    "Choosing where to live is personal, and broad neighbourhood descriptions rarely tell the whole story. Retford's centre, residential streets and outlying areas each offer different trade-offs; the right choice depends on your routine, transport needs and budget.",
    [
      {
        heading: "Start with your daily routine",
        paragraphs: [
          "Map the trips you make most often: work, school, shops, healthcare and visits to family. Test the journeys at the times you would travel, including the return trip, and check whether walking, cycling, bus or rail is practical from the actual address.",
        ],
      },
      {
        heading: "Visit at different times",
        paragraphs: [
          "Walk the streets on a weekday and at the weekend, and notice traffic, parking, noise, lighting and how convenient nearby amenities feel. A viewing is a limited snapshot; talk to residents where appropriate and check council planning information for changes that could affect the area.",
        ],
      },
      {
        heading: "Verify property-specific details",
        paragraphs: [
          "Check broadband and mobile coverage, flood-risk information, council tax and local services for the property itself. Do not infer school access, safety or travel convenience from an area name alone.",
        ],
      },
    ],
    council,
  ),
  guide(
    "living",
    "cost-of-living",
    "Cost of living in Retford",
    "Build a realistic household budget using current, address-specific costs.",
    "There is no single cost-of-living figure that describes life in Retford. Housing, commuting, household size and personal circumstances make a large difference, so a useful estimate starts with your own likely address and routine.",
    [
      {
        heading: "Budget beyond the rent or mortgage",
        paragraphs: [
          "Include council tax, energy, water, broadband, insurance, transport, food and any regular childcare or care costs. Ask providers for current quotes and check the council tax band and local charge for the exact property rather than relying on a general average.",
        ],
      },
      {
        heading: "Compare travel scenarios",
        paragraphs: [
          "A home that appears affordable may involve higher commuting costs or require a car. Price your actual door-to-door commute, including parking, rail fares, fuel and any connections. Check service frequency and travel time at the hours you need.",
        ],
      },
      {
        heading: "Use current, comparable evidence",
        paragraphs: [
          "When comparing homes, use recent listings and official charges, and compare like with like. Benefits, eligibility and energy support can change; consult current government or council guidance and avoid budgeting around support you have not confirmed.",
        ],
      },
    ],
    county,
  ),
  guide(
    "living",
    "schools-and-education",
    "Schools and education in Retford",
    "How to research school options, admissions and education provision in the Retford area.",
    "Finding the right education provision means more than making a list of nearby schools. Admissions rules, available places, age ranges and travel arrangements can change, so use official information and contact settings directly when comparing options.",
    [
      {
        heading: "Check admissions first",
        paragraphs: [
          "Nottinghamshire County Council provides information on applying for school places, deadlines and the admissions process. Read the current guidance for the relevant year and age group; proximity to a school does not guarantee a place or determine the outcome in every case.",
        ],
      },
      {
        heading: "Compare the things that matter to your family",
        paragraphs: [
          "Review each school's published information, inspection reports, curriculum, support provision and arrangements for before- or after-school care. An open day can help you ask specific questions about your child's needs and the school's current offer.",
        ],
      },
      {
        heading: "Plan the journey",
        paragraphs: [
          "Test the school run from the address you are considering, including walking routes, crossings, traffic and any school transport eligibility. Confirm details directly with the school or council before making a housing decision based on an assumed catchment.",
        ],
      },
    ],
    county,
  ),
  guide(
    "living",
    "healthcare",
    "Healthcare in Retford",
    "Find your way to local NHS services and check eligibility and availability with providers.",
    "Healthcare access depends on the service you need and your circumstances. GP registration, pharmacy support, urgent care and hospital services have different routes; this guide explains where to confirm current information rather than replacing clinical advice.",
    [
      {
        heading: "Routine and primary care",
        paragraphs: [
          "Use the NHS service finder to locate current GP practices, dentists, pharmacies and other services, then contact the provider about registration, appointments and eligibility. Availability and catchment arrangements can change.",
        ],
      },
      {
        heading: "Urgent help",
        paragraphs: [
          "For urgent but non-life-threatening medical help, use NHS 111 online or by phone to find the appropriate next step. For a life-threatening emergency, call 999. Do not rely on an independent town guide to assess symptoms.",
        ],
      },
      {
        heading: "Plan for ongoing needs",
        paragraphs: [
          "If you are moving, ask your current provider how to transfer prescriptions, records or ongoing treatment. Confirm the receiving service can meet your needs before making assumptions about local capacity.",
        ],
      },
    ],
    { label: "NHS service finder", url: "https://www.nhs.uk/service-search/" },
  ),
  guide(
    "living",
    "gp-surgeries",
    "GP surgeries in Retford",
    "Find current GP practice details and understand how to check registration arrangements.",
    "GP practice lists, opening hours and patient registration arrangements can change. Rather than reproduce a directory that may become stale, use the NHS service finder and confirm details with the practice that serves the address you are considering.",
    [
      {
        heading: "Find a practice",
        paragraphs: [
          "Search by postcode using the NHS GP service finder to see practices and their published contact details. Check each practice's registration information directly; a nearby surgery may not accept every postcode or have capacity for new patients.",
        ],
      },
      {
        heading: "Registering or changing address",
        paragraphs: [
          "Ask the practice what evidence it needs and how to transfer your care. If you take regular medication or need ongoing treatment, plan the transition early and confirm arrangements with both the current and new provider.",
        ],
      },
      {
        heading: "When you need help",
        paragraphs: [
          "Use NHS 111 for urgent medical advice when your GP is unavailable, and call 999 for a life-threatening emergency. Appointment access and out-of-hours arrangements are set by health providers and should be checked directly.",
        ],
      },
    ],
    { label: "NHS GP service finder", url: "https://www.nhs.uk/service-search/find-a-gp" },
  ),
  guide(
    "living",
    "hospitals",
    "Hospitals and urgent care near Retford",
    "Check the right route for hospital care, urgent treatment and emergency help.",
    "Hospital services are organised by need, not simply by the nearest town. Before travelling for treatment, check the NHS or hospital's current instructions, because some departments require referral, an appointment or a specific destination.",
    [
      {
        heading: "For an emergency",
        paragraphs: [
          "Call 999 or go to an emergency department for a life-threatening emergency. If you are unsure where to seek urgent help for a non-life-threatening problem, contact NHS 111, which can direct you to the appropriate local service.",
        ],
      },
      {
        heading: "Check before travelling",
        paragraphs: [
          "Use the NHS service finder or the hospital trust's official site to confirm which site provides the service you need, how to access it and any appointment requirements. A hospital site may not provide every specialty or walk-in service.",
        ],
      },
      {
        heading: "Plan practical access",
        paragraphs: [
          "Check current public transport, parking, accessibility and visiting arrangements with the hospital. If attending an appointment, follow the instructions in your letter or message and contact the department if you need adjustments.",
        ],
      },
    ],
    { label: "NHS service finder", url: "https://www.nhs.uk/service-search/" },
  ),
  guide(
    "living",
    "parks-and-playgrounds",
    "Parks and playgrounds in Retford",
    "Plan an outdoor break with children and verify the facilities you need beforehand.",
    "A park can turn an ordinary afternoon into a welcome change of scene. King's Park is a central place to consider, while other play areas and green spaces may suit families closer to home. Facilities and equipment should always be checked before travelling.",
    [
      {
        heading: "Choose a suitable stop",
        paragraphs: [
          "Think about your child's age, the length of the walk and what facilities matter, such as play equipment, seating or accessible paths. Check the district council's current information for location, maintenance notices and restrictions.",
        ],
      },
      {
        heading: "Make the visit easier",
        paragraphs: [
          "Bring water, weather-appropriate clothing and anything your family needs for a longer outing. Play facilities can be closed for repairs or affected by weather; have a nearby alternative rather than relying on a single feature.",
        ],
      },
      {
        heading: "Respect shared spaces",
        paragraphs: [
          "Follow park notices, supervise children around water and equipment, and leave the space tidy for other visitors. If you need a specific access feature, confirm it with the council before setting out.",
        ],
      },
    ],
    council,
  ),
  guide(
    "living",
    "public-services",
    "Public services in Retford",
    "Find the right organisation for district, county and national public services.",
    "Public services are delivered by several organisations, and the responsible authority depends on the issue. Knowing whether a question is for the district council, county council, NHS or another service can save time and help you reach current information.",
    [
      {
        heading: "District and county responsibilities",
        paragraphs: [
          "Bassetlaw District Council handles a range of local district services, while Nottinghamshire County Council is responsible for county services such as highways and libraries. Each authority publishes its own service directory, reporting routes and eligibility information.",
        ],
      },
      {
        heading: "Health and emergency services",
        paragraphs: [
          "Use the NHS for healthcare and emergency-service channels for immediate danger or urgent incidents. This guide is not an emergency directory; for a life-threatening emergency call 999.",
        ],
      },
      {
        heading: "Report and follow up",
        paragraphs: [
          "When reporting an issue, include the exact location, date and useful evidence, and keep any reference number. Check the authority's published response times and escalation process rather than assuming a report has been resolved.",
        ],
      },
    ],
    council,
  ),
  guide(
    "living",
    "recycling-and-bin-collections",
    "Recycling and bin collections in Retford",
    "Check collection dates, accepted materials and missed-bin reporting for your address.",
    "Waste collection arrangements are address-specific and can change around public holidays, service updates or operational disruption. The district council's online information is the reliable place to check your collection day and what belongs in each container.",
    [
      {
        heading: "Look up your collection",
        paragraphs: [
          "Use Bassetlaw District Council's waste and recycling pages or postcode lookup for the property. Check the set-out time, collection calendar and any current service notices; a neighbour's schedule may differ from yours.",
        ],
      },
      {
        heading: "Sort materials correctly",
        paragraphs: [
          "Accepted materials and preparation rules depend on the local service. Follow the council's current guidance for containers, food waste, garden waste and items that need a separate drop-off, rather than relying on packaging labels alone.",
        ],
      },
      {
        heading: "Missed collections and special waste",
        paragraphs: [
          "The council explains when and how to report a missed collection and which items are not collected at the kerbside. Check those rules before reporting, and use official arrangements for bulky, hazardous or electrical items.",
        ],
      },
    ],
    council,
  ),
  guide(
    "living",
    "community-groups",
    "Community groups in Retford",
    "Ways to discover local clubs, volunteering and community activities in the Retford area.",
    "Community life is easier to find through current local networks than through an old, static list. Groups change their meeting times, venues and membership arrangements, so use this guide as a way to search and make contact rather than as an endorsement directory.",
    [
      {
        heading: "Find a group that fits",
        paragraphs: [
          "Start with your interests, availability and access needs. Libraries, community venues, local noticeboards and established voluntary-sector directories can point towards groups for sport, arts, hobbies, support and volunteering.",
        ],
      },
      {
        heading: "Check before attending",
        paragraphs: [
          "Contact the organiser to confirm that the group is active, where it meets, whether visitors are welcome and if there is a fee or booking requirement. Ask about safeguarding, accessibility and any age restrictions where relevant.",
        ],
      },
      {
        heading: "Getting involved",
        paragraphs: [
          "A first visit or introductory session can help you decide whether a group suits you. If you are volunteering, clarify the role, time commitment, training and any checks required before you commit.",
        ],
      },
    ],
    county,
  ),
  guide(
    "living",
    "retford-for-families",
    "Retford for families",
    "A practical checklist for families weighing up everyday life and activities in Retford.",
    "Families experience a town through routines: school runs, childcare, healthcare, parks, shops and the trips that make up an ordinary week. Retford may suit your household, but it is worth testing those routines from the specific neighbourhood you are considering.",
    [
      {
        heading: "Think about the weekly routine",
        paragraphs: [
          "Map school, childcare, work, shopping and healthcare journeys at realistic times. Confirm admissions and childcare availability directly, and compare walking, public transport and driving options from a potential home.",
        ],
      },
      {
        heading: "Find places for family time",
        paragraphs: [
          "King's Park, the town centre, local heritage and surrounding outdoor areas can provide different kinds of outings. Check facilities, opening arrangements and access before planning around a particular activity.",
        ],
      },
      {
        heading: "Check the details that matter",
        paragraphs: [
          "Visit areas at different times and verify school admissions, healthcare registration, play facilities and travel links with the responsible organisations. Online descriptions cannot replace checking whether a place works for your own family.",
        ],
      },
    ],
    county,
  ),

  guide(
    "visit",
    "visitor-guide",
    "Retford visitor guide",
    "Get your bearings and plan a relaxed first visit to Retford, Nottinghamshire.",
    "Retford is a market town that is easy to explore at a slower pace. The centre, green space, museum and nearby waterways give you several ways to spend a visit; the best itinerary depends on opening times, transport and how much walking you want to do.",
    [
      {
        heading: "Start with the centre",
        paragraphs: [
          "Use the market place as a natural orientation point, then explore the nearby streets and local businesses. The railway station is within walking distance of the centre, though you should check your route and allow time for the walk.",
        ],
      },
      {
        heading: "Choose one or two highlights",
        paragraphs: [
          "Add King's Park for a green break, Bassetlaw Museum for local history or a planned section of the Chesterfield Canal for a longer outdoor visit. Check each venue or route's current information before building the day around it.",
        ],
      },
      {
        heading: "Leave room to be flexible",
        paragraphs: [
          "Market arrangements, opening hours, weather and transport timetables can affect your plans. Check the live details, carry a backup idea and avoid scheduling connections too tightly.",
        ],
      },
    ],
  ),
  guide(
    "visit",
    "how-to-get-to-retford",
    "How to get to Retford",
    "Compare rail, bus and road options and check live travel details before your journey.",
    "Retford can be reached by rail and road, with local buses connecting parts of the town and surrounding settlements. Your best option depends on your starting point, travel time and whether you need to continue beyond the centre.",
    [
      {
        heading: "By train",
        paragraphs: [
          "Use the National Rail journey planner for your travel date, connections, engineering work and station information. Check accessibility and facilities directly, and allow time for onward travel if your destination is outside the centre.",
        ],
      },
      {
        heading: "By bus or car",
        paragraphs: [
          "Check current operator timetables for bus routes, especially for evening and weekend journeys. If driving, plan parking before arrival and confirm current charges and restrictions with the council.",
        ],
      },
      {
        heading: "Plan the last part",
        paragraphs: [
          "The final walk or connection can be important if you have luggage, mobility needs or a timed appointment. Check distances, crossing points and any onward service before setting off.",
        ],
      },
    ],
    { label: "National Rail journey planner", url: "https://www.nationalrail.co.uk/journey-planner/" },
  ),
  guide(
    "visit",
    "trains",
    "Trains to and from Retford",
    "Use live rail tools to plan a Retford journey and check station arrangements.",
    "Rail can be a convenient way to reach Retford, but timetables, fares and station facilities depend on the date and operator. Use current rail information for your particular journey rather than relying on a general route summary.",
    [
      {
        heading: "Plan your journey",
        paragraphs: [
          "Search National Rail for the date and time you plan to travel. Check changes, engineering work, ticket conditions and the details of any connection; leave contingency for delays if you have a timed onward booking.",
        ],
      },
      {
        heading: "Check station accessibility",
        paragraphs: [
          "Confirm the current facilities, step-free access and assistance arrangements at Retford and at any interchange stations. If you need assistance, follow the operator's booking guidance and contact them if circumstances change.",
        ],
      },
      {
        heading: "Continue from the station",
        paragraphs: [
          "The town centre is within walking distance, but the most suitable route depends on luggage, mobility and weather. For onward buses or taxis, check current local options and allow time for the connection.",
        ],
      },
    ],
    { label: "National Rail journey planner", url: "https://www.nationalrail.co.uk/journey-planner/" },
  ),
  guide(
    "visit",
    "buses",
    "Buses in Retford",
    "How to check local bus routes, timetables and connections around Retford.",
    "Bus services can connect Retford with local neighbourhoods and nearby places, but route coverage and frequency vary. Always check the operator's current timetable for the day and time you need, especially if you are travelling in the evening or at weekends.",
    [
      {
        heading: "Check your exact journey",
        paragraphs: [
          "Use a current journey planner and the bus operator's timetable to confirm stops, service dates, fares and any changes. Some routes run less frequently outside peak times, and a route shown on a map may not operate every day.",
        ],
      },
      {
        heading: "Allow for connections",
        paragraphs: [
          "If changing between buses or connecting with a train, leave enough time for delays and check the return service before you set off. Rural services may have limited alternatives if you miss a connection.",
        ],
      },
      {
        heading: "Accessibility and travel updates",
        paragraphs: [
          "Ask the operator about accessible vehicles, stop conditions, assistance and current service notices if these matter to your journey. Timetables and disruption are controlled by operators, not by this guide.",
        ],
      },
    ],
    county,
  ),
  guide(
    "visit",
    "car-parking",
    "Car parking in Retford",
    "Find current public parking information and plan a convenient arrival in Retford.",
    "Parking locations, charges, time limits and restrictions can change. Check the district council's current parking information before travelling, and choose a car park based on your destination and any access requirements.",
    [
      {
        heading: "Check location and cost",
        paragraphs: [
          "Use Bassetlaw District Council's parking pages for the current car park list, payment methods, charges, opening arrangements and restrictions. Read signs on arrival because local notices take precedence over a general online summary.",
        ],
      },
      {
        heading: "Plan around your visit",
        paragraphs: [
          "Allow extra time at busy periods and when the market or a town event is taking place. If you are staying for several hours, check the maximum stay and whether you can extend or pay through the available method.",
        ],
      },
      {
        heading: "Accessible parking",
        paragraphs: [
          "Confirm the number and location of accessible bays, their terms and the step-free route from the car park to your destination. If a particular facility is essential, verify it with the council before setting out.",
        ],
      },
    ],
    council,
  ),
  guide(
    "visit",
    "public-toilets",
    "Public toilets in Retford",
    "Check current public toilet locations, opening arrangements and accessible facilities.",
    "Knowing where facilities are can make a visit easier, particularly for families and people planning a longer walk. Public toilet provision and opening hours may change, so check the latest council information rather than relying on an old directory.",
    [
      {
        heading: "Find current facilities",
        paragraphs: [
          "Look for the district council's current public convenience information and confirm which facilities are open on your planned day. Seasonal hours, maintenance or changes in provision may affect availability.",
        ],
      },
      {
        heading: "Check access details",
        paragraphs: [
          "If you need an accessible toilet, baby-changing facility or a particular access arrangement, verify it directly before travelling. Facility descriptions can differ in the details that matter to an individual visitor.",
        ],
      },
      {
        heading: "Plan a backup",
        paragraphs: [
          "When walking further from the centre, identify an alternative stop such as a venue where you are already a customer. Do not assume that toilets at parks, shops or transport facilities are open to the public.",
        ],
      },
    ],
    council,
  ),
  guide(
    "visit",
    "accessible-retford",
    "Accessible Retford",
    "Plan a visit around your own access needs and verify routes and facilities in advance.",
    "Accessibility is personal, and a general description cannot tell you whether a route or venue will work for you. This guide offers a practical way to check transport, public spaces and attractions before travelling to Retford.",
    [
      {
        heading: "Plan the whole journey",
        paragraphs: [
          "Check station assistance, vehicle access, parking and the route between each stop. A journey may be accessible in parts but difficult at a particular crossing, surface or entrance, so consider the door-to-door route.",
        ],
      },
      {
        heading: "Ask venues specific questions",
        paragraphs: [
          "Contact attractions and businesses about step-free entrances, seating, toilets, quiet spaces, assistance animals and any temporary restrictions. Describe the access features you need rather than relying on a single accessibility label.",
        ],
      },
      {
        heading: "Build in flexibility",
        paragraphs: [
          "Allow extra time and keep an alternative plan in case of disruption or a facility being unavailable. For public spaces, check current notices and route conditions with the responsible organisation before setting out.",
        ],
      },
    ],
    { label: "AccessAble", url: "https://www.accessable.co.uk/" },
  ),
  guide(
    "visit",
    "where-to-stay",
    "Where to stay in Retford",
    "Choose accommodation by location, transport and the facilities you actually need.",
    "Accommodation availability and prices change constantly, so this guide focuses on how to choose rather than naming a fixed list. Start with the purpose of your visit, then compare the location, travel arrangements and facilities of individual places to stay.",
    [
      {
        heading: "Choose your base",
        paragraphs: [
          "A town-centre stay may suit visitors who want to walk to shops and restaurants; a place farther out may offer a different setting but require transport. Check the route from the property to the station, your planned activities and the places you will visit after dark.",
        ],
      },
      {
        heading: "Compare what is included",
        paragraphs: [
          "Read current booking terms, cancellation rules, check-in times, parking arrangements and accessibility information. Contact the property directly with specific questions and confirm the total price, including any additional fees.",
        ],
      },
      {
        heading: "Check independent reviews carefully",
        paragraphs: [
          "Look for recent, specific reviews that mention the facilities important to you. Verify critical information with the accommodation provider rather than assuming a listing or older review is current.",
        ],
      },
    ],
  ),
  guide(
    "visit",
    "day-out-in-retford",
    "A day out in Retford",
    "An easy-going one-day itinerary combining the town centre with a local highlight.",
    "Retford works well as a relaxed day out when you choose a few stops and leave room for the unexpected. This outline is deliberately flexible: market arrangements, attraction opening times and the weather will shape the best version of the day.",
    [
      {
        heading: "Morning: arrive and get your bearings",
        paragraphs: [
          "Start around the market place and explore the streets nearby. If the market is operating on your chosen day, browse it; otherwise, enjoy the centre and check which local businesses are open.",
        ],
      },
      {
        heading: "Afternoon: pick one main activity",
        paragraphs: [
          "Choose King's Park for a green break, Bassetlaw Museum for local history or a planned canal-side walk for more time outdoors. Check opening arrangements and route conditions before choosing.",
        ],
      },
      {
        heading: "Leave a comfortable margin",
        paragraphs: [
          "Plan lunch and return transport without a tight timetable. Check the last useful train or bus, current parking rules and any venue closing time before the day begins.",
        ],
      },
    ],
  ),
  guide(
    "visit",
    "weekend-in-retford",
    "A weekend in Retford",
    "Plan a two-day visit with room for Retford's centre, local heritage and surrounding landscape.",
    "A weekend gives you more time to enjoy Retford without trying to fit every stop into one day. Use the first day to explore the centre and the second for a museum, park or carefully planned outing nearby.",
    [
      {
        heading: "Day one: the town",
        paragraphs: [
          "Begin at the market place, browse the centre and leave time for a meal or a walk to King's Park. If visiting the market or a particular venue is important, confirm its current operating day and opening hours before booking travel.",
        ],
      },
      {
        heading: "Day two: choose a different pace",
        paragraphs: [
          "Consider Bassetlaw Museum for local context or a section of the Chesterfield Canal for an outdoor visit. If you plan to travel beyond town, check return transport and the opening details of your destination first.",
        ],
      },
      {
        heading: "Book and travel thoughtfully",
        paragraphs: [
          "Compare accommodation by location and cancellation terms, and check transport timetables for the full weekend. Services can be less frequent on Sundays and public holidays, so confirm connections before committing to an itinerary.",
        ],
      },
    ],
  ),
  guide(
    "visit",
    "best-time-to-visit",
    "Best time to visit Retford",
    "Choose a time to visit based on weather, activities, opening days and your preferred pace.",
    "There is no single best time to visit Retford. The right day or season depends on whether you want a market-town atmosphere, a quiet walk, a museum visit or a particular event.",
    [
      {
        heading: "Choose your priorities",
        paragraphs: [
          "If you want to see the town at its busiest, check the current market schedule and local events. If you prefer a quieter visit, a non-event weekday may suit you, although some small businesses or attractions may have shorter opening hours.",
        ],
      },
      {
        heading: "Think about the season",
        paragraphs: [
          "Outdoor walks are shaped by daylight, temperature and ground conditions. In colder or wetter months, plan a shorter route and an indoor alternative; in warmer weather, carry water and check for any route or conservation notices.",
        ],
      },
      {
        heading: "Confirm the date-specific details",
        paragraphs: [
          "Check transport, attraction hours, market arrangements and local event listings for the dates you have in mind. Public holidays and seasonal changes can affect both services and opening times.",
        ],
      },
    ],
  ),

  guide(
    "town-guide",
    "shops",
    "Shops in Retford",
    "Find your way around Retford's shopping streets and check individual business details.",
    "Retford's shopping offer is part of a working town centre, with a mix of independent businesses and everyday services. A visit is more rewarding if you allow time to browse and check the opening hours of any particular shop you are travelling to see.",
    [
      {
        heading: "Browse the centre",
        paragraphs: [
          "Start around the market place and explore the surrounding streets. Shops are spread across the centre, so a short walk can reveal more than a single high-street stretch. A current map can help you plan around a specific destination.",
        ],
      },
      {
        heading: "Check before you travel",
        paragraphs: [
          "Opening hours vary, especially for smaller businesses and around holidays. Confirm directly with the shop if you need a particular product, service or collection, and check parking or public transport for the time you plan to arrive.",
        ],
      },
      {
        heading: "Support local businesses",
        paragraphs: [
          "Independent and specialist shops add variety to the town centre. If a business is new to you, check its own current information for services, payment options and accessibility rather than relying on an old listing.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "independent-shops",
    "Independent shops in Retford",
    "How to discover Retford's smaller businesses and make a useful town-centre shopping trip.",
    "Independent shops often reflect the character of a town, but their opening hours, stock and services can change quickly. Exploring on foot and checking directly with a business is the most reliable way to discover what is available.",
    [
      {
        heading: "Explore beyond the main route",
        paragraphs: [
          "Take time to walk the streets around the market place and look for specialist retailers, services and businesses that are easy to miss when you are driving through. Market days and local events can make the centre feel different from a quiet weekday.",
        ],
      },
      {
        heading: "Check details before making a special trip",
        paragraphs: [
          "Search for the business's own website or current social channel to confirm opening times, stock and payment options. If you need a specific item or appointment, contact the shop before travelling.",
        ],
      },
      {
        heading: "Help local businesses be found",
        paragraphs: [
          "Where a business offers a good experience, consider sharing accurate details with friends or leaving a fair, recent review. Avoid posting private information or treating a single visit as a complete picture of a business.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "shopping-in-retford",
    "Shopping in Retford",
    "Plan a practical shopping trip around the town centre, market and local services.",
    "Shopping in Retford is best treated as a town-centre browse rather than a single destination. Combine the shops you need with a walk around the market place, and check the details of individual businesses if you have a particular item in mind.",
    [
      {
        heading: "Plan your route",
        paragraphs: [
          "Group errands by location and check walking distances between them. The centre is compact, but opening hours differ and not every business is open every day. Make a short list of essential stops, then leave time for browsing.",
        ],
      },
      {
        heading: "Market and independent businesses",
        paragraphs: [
          "If you want to visit the market, confirm the current schedule and any special arrangements. Smaller businesses can offer specialist services, but stock and hours vary; contact them directly for time-sensitive purchases.",
        ],
      },
      {
        heading: "Getting there",
        paragraphs: [
          "Check public transport times or current council parking information before travelling. At busy times, allow extra time to find a space and get between the car park and the shops you need.",
        ],
      },
    ],
    council,
  ),
  guide(
    "town-guide",
    "cafes",
    "Cafes in Retford",
    "Find a place to pause while exploring Retford and check current menus and opening hours.",
    "A café stop can make a town-centre visit feel less hurried. Retford has places to pause around the centre, but businesses change their menus, hours and facilities, so confirm details directly if you have a specific requirement.",
    [
      {
        heading: "Choose a convenient stop",
        paragraphs: [
          "Look around the market place and nearby streets when planning a break between shopping, a museum visit or a walk in King's Park. If you are meeting someone, agree a specific venue and check it is open at the time you plan to arrive.",
        ],
      },
      {
        heading: "Check dietary and access needs",
        paragraphs: [
          "Menus and allergen procedures vary. Contact the café directly about dietary requirements, seating, step-free access or other needs, and make clear that you need current information.",
        ],
      },
      {
        heading: "Leave room for local discovery",
        paragraphs: [
          "Independent businesses may have limited hours or seasonal changes. A recent business listing or the café's own updates are more reliable than an old directory entry.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "restaurants",
    "Restaurants in Retford",
    "Plan a meal in Retford with current opening, booking and dietary information.",
    "Eating out can be a useful part of a visit or a way to support the town centre. Restaurant choices, opening days and menus change, so use current information from the restaurant itself when planning a meal.",
    [
      {
        heading: "Choose by occasion",
        paragraphs: [
          "Think about the time available, group size, budget and location before choosing a restaurant. If you are arriving by train or attending an event, allow enough time to walk between the station, venue and restaurant.",
        ],
      },
      {
        heading: "Check booking and menu details",
        paragraphs: [
          "Confirm whether a booking is needed, especially for larger groups or busy periods. Ask the restaurant about current menus, allergens, dietary needs, children, accessibility and payment methods directly.",
        ],
      },
      {
        heading: "Keep plans flexible",
        paragraphs: [
          "Opening hours and availability may differ on holidays or at short notice. Have an alternative in mind and confirm arrangements on the day if your visit depends on a particular venue.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "pubs-and-bars",
    "Pubs and bars in Retford",
    "Plan an evening in Retford and check current venue, transport and accessibility details.",
    "Pubs and bars can be part of a relaxed evening or a meal out, but opening hours, events and entry arrangements change. Check directly with the venue before making a special trip or planning around a particular event.",
    [
      {
        heading: "Check what's on",
        paragraphs: [
          "Look at the venue's current information for opening times, food service, live events, booking and age policies. Do not assume a regular event or food offering is running on the date you plan to visit.",
        ],
      },
      {
        heading: "Plan your journey home",
        paragraphs: [
          "Check the final bus or train, parking rules and safe options for getting home before you go out. Evening transport can be less frequent than daytime services.",
        ],
      },
      {
        heading: "Consider the group",
        paragraphs: [
          "Contact the venue about accessibility, seating, dietary options and group arrangements. Follow venue rules and drink responsibly; this guide is not a live venue directory.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "takeaways",
    "Takeaways in Retford",
    "Find current takeaway menus and collection or delivery details directly from local businesses.",
    "Takeaway menus, delivery areas and opening times are business-specific and can change. For accurate information, use a takeaway's own current menu or contact the business before ordering.",
    [
      {
        heading: "Check the menu and service area",
        paragraphs: [
          "Confirm current prices, minimum orders, delivery areas, collection times and payment options with the business. Third-party menus can lag behind a restaurant's own updates.",
        ],
      },
      {
        heading: "Food allergies and dietary needs",
        paragraphs: [
          "If you have an allergy or dietary requirement, speak directly to the business and explain what you need to avoid. Do not rely on an old menu description or assume that a dish is prepared in an allergen-free environment.",
        ],
      },
      {
        heading: "Order considerately",
        paragraphs: [
          "At busy times, allow for longer preparation and delivery. Keep confirmation details until the order is complete and contact the business promptly if anything is wrong.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "chinese-takeaways",
    "Chinese takeaways in Retford",
    "How to find current Chinese takeaway menus and verify ordering details in Retford.",
    "If you are looking for Chinese food to take away in Retford, check current local business listings and confirm details with the restaurant itself. This guide avoids publishing a static name-and-number list that could quickly become inaccurate.",
    [
      {
        heading: "Find a current business",
        paragraphs: [
          "Use an up-to-date search or map listing, then check whether the business's own website or ordering channel confirms the address, opening hours and service area. Confirm that the business is open before travelling to collect.",
        ],
      },
      {
        heading: "Ask about ingredients and allergens",
        paragraphs: [
          "Recipes, ingredients and preparation practices differ. Contact the restaurant directly about allergies, cross-contamination and dietary requirements rather than relying on a generic menu label.",
        ],
      },
      {
        heading: "Check the total order",
        paragraphs: [
          "Confirm prices, delivery minimums, service fees, collection time and payment options before placing an order. Keep your order confirmation until you have received it.",
        ],
      },
    ],
  ),
  guide(
    "town-guide",
    "markets",
    "Markets in Retford",
    "Check current market arrangements and make a market visit part of a town-centre day.",
    "Markets are part of Retford's identity, but the days they operate, the stalls present and any event arrangements can change. Check the latest information before travelling specifically for a market.",
    [
      {
        heading: "Confirm the market is on",
        paragraphs: [
          "Look to Bassetlaw District Council or current local event information for the schedule and any changes. Weather, public holidays and special events can affect the normal arrangement, and individual stallholders may not attend every session.",
        ],
      },
      {
        heading: "Explore beyond the stalls",
        paragraphs: [
          "Use the market place as a starting point for nearby shops, cafés and historic streets. Arriving with time to browse makes it easier to enjoy the centre without trying to fit too many stops into a short visit.",
        ],
      },
      {
        heading: "Plan practical details",
        paragraphs: [
          "Check parking, bus and train options for the day, and bring a reusable bag if useful. If you need a particular product or stall, verify its attendance directly rather than assuming it will be there.",
        ],
      },
    ],
    council,
  ),
  guide(
    "town-guide",
    "local-services",
    "Local services in Retford",
    "Find current local services and identify which organisation can answer your question.",
    "Everyday services range from repairs and personal care to professional advice and public services. Businesses and providers change, so a responsible local guide should help you check current details rather than promise an exhaustive directory.",
    [
      {
        heading: "Start with the service you need",
        paragraphs: [
          "Search for the specific service and check the provider's own information for address, qualifications, current availability and service area. For regulated or safety-critical work, verify credentials with the relevant professional body.",
        ],
      },
      {
        heading: "Compare providers fairly",
        paragraphs: [
          "Ask about written quotes, cancellation terms, insurance, guarantees and how complaints are handled. Be cautious with unsolicited offers and avoid paying in full before understanding the agreement.",
        ],
      },
      {
        heading: "For council services",
        paragraphs: [
          "Use Bassetlaw District Council or Nottinghamshire County Council for public services and reporting routes. The responsible organisation depends on the issue, so start with its official service directory.",
        ],
      },
    ],
    council,
  ),

  guide(
    "history",
    "retford-market-town",
    "Retford as a market town",
    "Explore how the market place and surrounding streets express Retford's civic and trading history.",
    "Retford's identity as a market town is easiest to understand by looking at the relationship between the market place and the streets around it. Trade, civic life and daily services all left their mark on the centre, although the town continues to change.",
    [
      {
        heading: "The market place as a centre",
        paragraphs: [
          "Markets historically brought people from nearby settlements together to exchange goods and news. The central open space and surrounding premises reflect this role, but the details of particular rights, dates and buildings should be checked against archival or museum sources.",
        ],
      },
      {
        heading: "A town shaped by its connections",
        paragraphs: [
          "Roads, waterways and later rail connections linked Retford to a wider regional economy. These networks influenced what was traded, where people travelled and how the town developed over time.",
        ],
      },
      {
        heading: "Reading the town today",
        paragraphs: [
          "A walk around the centre lets you notice the changing uses of buildings and the ways modern shops occupy historic streets. For a sourced account, consult Bassetlaw Museum and local archives rather than relying on a simplified single-date story.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "history",
    "retford-town-hall",
    "Retford Town Hall",
    "A guide to finding out more about Retford Town Hall and its place in local civic life.",
    "Town halls are more than architectural landmarks: they reflect how local civic life has been organised and represented. Retford Town Hall is part of the town-centre streetscape, but its present use, access and event arrangements should be checked before visiting.",
    [
      {
        heading: "Notice the building in context",
        paragraphs: [
          "Look at the hall in relation to the market place and surrounding buildings. Its position helps explain the connection between civic activity and the historic centre, while architectural details can prompt questions about the period in which it was built.",
        ],
      },
      {
        heading: "Verify the history",
        paragraphs: [
          "For the building's construction date, architect, original function and later changes, use local archival material, museum research or a reliable listed-building record. This page does not assign dates without a source.",
        ],
      },
      {
        heading: "Check access and events",
        paragraphs: [
          "A civic building may host events or have restricted access rather than operate as a daily visitor attraction. Confirm opening, booking and access arrangements with the current venue or responsible authority.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "history",
    "the-mayflower-pilgrims",
    "Retford and the Mayflower story",
    "A careful starting point for researching claimed connections between Retford and the Mayflower story.",
    "Stories linking local people and places to the Mayflower voyage are part of a wider history of migration, religion and settlement. Because family histories and popular retellings can be difficult to verify, specific claims should be traced to documentary evidence.",
    [
      {
        heading: "Separate tradition from evidence",
        paragraphs: [
          "When researching a claimed connection, identify the person, date and source behind it. Parish registers, wills, contemporary records and specialist historical research are stronger evidence than an unsourced web page or a repeated local anecdote.",
        ],
      },
      {
        heading: "Understand the wider context",
        paragraphs: [
          "The Mayflower voyage was one episode in a larger history of religious dissent, migration and English settlement in North America. A local connection should be placed in that context rather than treated as the whole story.",
        ],
      },
      {
        heading: "Where to continue researching",
        paragraphs: [
          "Ask Bassetlaw Museum or a local archive about relevant records and published research. Be precise about uncertainty when sharing family or place claims, and avoid presenting a possible connection as established fact.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "history",
    "retford-railway",
    "Retford and the railway",
    "Discover how rail connections fit into Retford's changing transport and town history.",
    "Railways changed how people and goods moved across the region, and Retford's station remains an important transport link. Its history is best understood alongside the town's earlier roads and waterways and the changing needs of local travellers.",
    [
      {
        heading: "Railways in the town's story",
        paragraphs: [
          "The arrival and development of railway services connected Retford to wider routes and influenced travel, commerce and daily life. Specific dates, lines and station changes should be checked against railway archives and local historical records.",
        ],
      },
      {
        heading: "The station today",
        paragraphs: [
          "The station is both a practical gateway and a place to notice how transport infrastructure sits within the town. For current platforms, services, accessibility and facilities, use National Rail rather than assuming historical descriptions still apply.",
        ],
      },
      {
        heading: "Explore the wider network",
        paragraphs: [
          "Rail history connects with the story of canals and roads that served the district before and alongside rail travel. Bassetlaw Museum and railway heritage sources can help develop a more detailed, sourced timeline.",
        ],
      },
    ],
    { label: "National Rail", url: "https://www.nationalrail.co.uk/" },
  ),
  guide(
    "history",
    "chesterfield-canal-history",
    "A short history of the Chesterfield Canal",
    "Understand the canal's role in regional transport and find trustworthy sources for its history.",
    "The Chesterfield Canal is part of the industrial and landscape history of the area around Retford. Canals carried goods and connected communities before road haulage and modern transport transformed how freight moved.",
    [
      {
        heading: "Why canals mattered",
        paragraphs: [
          "A canal linked places that needed dependable routes for moving bulky goods. The engineering, locks, bridges and wharves that supported canal traffic also shaped work and settlement along the waterway.",
        ],
      },
      {
        heading: "From working waterway to heritage route",
        paragraphs: [
          "The canal's later story includes changing commercial use, restoration and recreation. The exact history of particular sections and structures deserves careful sourcing from specialist canal records rather than a generalized account.",
        ],
      },
      {
        heading: "Learn more on the route",
        paragraphs: [
          "Interpretation, surviving features and the towpath can make the canal's history visible during a walk. The Chesterfield Canal Trust provides current information about heritage, restoration and visitor activity.",
        ],
      },
    ],
    canal,
  ),
  guide(
    "history",
    "historic-streets",
    "Historic streets in Retford",
    "Explore the town centre's historic street pattern and learn how to research its buildings.",
    "A town's history often makes most sense at street level. Retford's central streets connect the market place with civic, commercial and religious buildings, and a careful walk offers clues about how the town has grown.",
    [
      {
        heading: "Take a slow walk",
        paragraphs: [
          "Notice how streets meet the market place, where building lines change and which properties seem to have been adapted over time. These observations help frame questions, but visual clues alone cannot establish a building's date or original use.",
        ],
      },
      {
        heading: "Use records to test what you see",
        paragraphs: [
          "Check local history publications, archive records and listed-building entries for verified details. Bassetlaw Museum can be a useful starting point for local context and further sources.",
        ],
      },
      {
        heading: "Respect the present-day town",
        paragraphs: [
          "Historic streets remain places where people live and work. Keep to public areas, avoid photographing people or private interiors without permission and follow any access restrictions.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "history",
    "old-photographs-of-retford",
    "Finding old photographs of Retford",
    "Where to look for historic images and how to use them responsibly.",
    "Old photographs can make change in a town tangible: shopfronts, street layouts, fashions and transport become visible in a single frame. A good local image is more useful when its date, location and creator are known.",
    [
      {
        heading: "Start with local collections",
        paragraphs: [
          "Ask Bassetlaw Museum, local archives and libraries about image collections, catalogues and digitised material. Search by street, building, event and date range, and keep a note of catalogue references so you can return to the original record.",
        ],
      },
      {
        heading: "Check the caption",
        paragraphs: [
          "A photograph's online caption may be incomplete or mistaken. Compare landmarks, street names and archival notes; distinguish an estimated date from a confirmed one and record any uncertainty.",
        ],
      },
      {
        heading: "Respect copyright and privacy",
        paragraphs: [
          "An old photograph is not automatically free to reproduce. Check the collection's rights statement and request permission where needed. Follow the archive's terms when downloading, publishing or sharing an image.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "history",
    "retford-timeline",
    "Retford history timeline",
    "A framework for exploring Retford's history without oversimplifying dates or evidence.",
    "A timeline is a helpful way to organise local history, but a short list can hide uncertainty and gradual change. Retford's story spans civic life, trade, transport, buildings and the surrounding landscape.",
    [
      {
        heading: "Think in themes as well as dates",
        paragraphs: [
          "Organise research around the market town, waterways, railways, civic buildings and changing town centre. Many local changes developed over years rather than on a single memorable date.",
        ],
      },
      {
        heading: "Use evidence for each entry",
        paragraphs: [
          "For every proposed date, identify a reliable source such as a museum publication, archive record or contemporary document. Record whether a date is exact, approximate or disputed, and avoid repeating unsourced claims.",
        ],
      },
      {
        heading: "Build a fuller picture",
        paragraphs: [
          "Consult Bassetlaw Museum and local archives to explore primary sources and detailed local research. Compare different accounts and include everyday life as well as major transport or civic milestones.",
        ],
      },
    ],
    museum,
  ),
  guide(
    "history",
    "heritage-trail",
    "A self-guided Retford heritage trail",
    "Explore the town centre on foot and use reliable sources to add context to what you see.",
    "A self-guided heritage walk is a flexible way to get to know Retford. This suggested approach focuses on the market place and surrounding streets; use a current map and choose a route that suits your time and access needs.",
    [
      {
        heading: "Begin at the market place",
        paragraphs: [
          "Look at how the surrounding streets connect with the open centre and note the mix of civic, commercial and religious buildings. Continue along nearby public streets, choosing stops that interest you rather than trying to cover every landmark.",
        ],
      },
      {
        heading: "Read the buildings carefully",
        paragraphs: [
          "Look for changes in materials, scale and use, but treat those observations as questions to investigate. Use museum or archive material to check dates, original functions and the history of specific buildings.",
        ],
      },
      {
        heading: "Make the route comfortable",
        paragraphs: [
          "Allow time for crossings, rest stops and any venue opening times. Keep to public routes and confirm accessibility details if surfaces, steps or distances affect your plans.",
        ],
      },
    ],
    museum,
  ),

  guide(
    "information",
    "contact-numbers",
    "Important contact numbers",
    "Use official directories for current council, health and service contact details.",
    "Phone numbers and service hours change, so a static list can misdirect people when they need help. Use the responsible organisation's current contact page for non-emergency questions and use emergency channels for immediate danger.",
    [
      {
        heading: "For emergencies",
        paragraphs: [
          "Call 999 for an immediate threat to life, a serious crime in progress or a fire or medical emergency. For urgent, non-life-threatening medical advice, NHS 111 can help direct you to an appropriate service.",
        ],
      },
      {
        heading: "For council and local services",
        paragraphs: [
          "Use Bassetlaw District Council or Nottinghamshire County Council's official contact pages to find the correct team and opening hours. Online reporting forms may be the quickest route for some non-urgent issues.",
        ],
      },
      {
        heading: "For healthcare",
        paragraphs: [
          "Use the NHS service finder for current practice and service contact information. Do not share sensitive personal details with an unverified number or through an unofficial directory.",
        ],
      },
    ],
    council,
  ),
  guide(
    "information",
    "emergency-services",
    "Emergency services in Retford",
    "Know what to do in an emergency and use official channels for current local information.",
    "In an emergency, speed and clarity matter. This page gives general signposting only; emergency operators and official services provide the current response and instructions for your situation.",
    [
      {
        heading: "Call 999 for an emergency",
        paragraphs: [
          "Call 999 when someone is in immediate danger, needs urgent life-saving medical help, a serious crime is happening or there is a fire. Give the operator your exact location and follow their instructions.",
        ],
      },
      {
        heading: "When it is urgent but not an emergency",
        paragraphs: [
          "For urgent medical advice that is not life-threatening, use NHS 111 online or by phone. For non-emergency police matters, use the current official police contact route rather than tying up emergency lines.",
        ],
      },
      {
        heading: "Report hazards safely",
        paragraphs: [
          "For a non-immediate issue such as a road defect or local service problem, contact the responsible authority using its official reporting page. If the situation becomes dangerous, use emergency channels.",
        ],
      },
    ],
    { label: "NHS 111", url: "https://111.nhs.uk/" },
  ),
  guide(
    "information",
    "council-services",
    "Council services for Retford",
    "Find the right council for local services, reporting and resident information.",
    "Retford residents may need services from both Bassetlaw District Council and Nottinghamshire County Council. The right authority depends on the issue, so begin with the official service directory rather than sending a request to the wrong team.",
    [
      {
        heading: "Bassetlaw District Council",
        paragraphs: [
          "Use the district council's current pages for services such as waste and recycling, parking, planning and district-level local information. Check the relevant service page for eligibility, charges, online forms and contact options.",
        ],
      },
      {
        heading: "Nottinghamshire County Council",
        paragraphs: [
          "The county council provides county-level services including roads and highways, libraries and some transport or education information. Responsibility can depend on the service, so check the council's own directory.",
        ],
      },
      {
        heading: "Make an effective enquiry",
        paragraphs: [
          "Provide a clear location, relevant dates and any report reference. Use official channels for personal information and check published response times before following up.",
        ],
      },
    ],
    council,
  ),
  guide(
    "information",
    "transport-links",
    "Transport links for Retford",
    "Plan rail, bus and road journeys around current operators and your final destination.",
    "Retford is connected by rail and road, with bus routes serving the town and wider district. A transport link is only useful if it runs when you need it, so check the complete journey for your travel date.",
    [
      {
        heading: "Rail",
        paragraphs: [
          "Use National Rail to check train times, fares, changes, station facilities and disruption. If travelling onward from Retford, plan the transfer and confirm the final service before you leave.",
        ],
      },
      {
        heading: "Buses and local connections",
        paragraphs: [
          "Use current operator timetables and journey planners to confirm stops, frequency and service days. Services in the wider district can be less frequent than in a city, especially in the evening or on Sundays.",
        ],
      },
      {
        heading: "Road and active travel",
        paragraphs: [
          "Check live road conditions and parking arrangements before driving. For walking and cycling, use a route planner suited to your needs and verify surfaces, crossings and shared-path restrictions on the ground.",
        ],
      },
    ],
    { label: "National Rail journey planner", url: "https://www.nationalrail.co.uk/journey-planner/" },
  ),
  guide(
    "information",
    "parking-information",
    "Parking information for Retford",
    "Check current car park locations, charges, restrictions and accessible parking details.",
    "Parking information can become outdated quickly when charges, payment methods or restrictions change. For a reliable visit, confirm the details with Bassetlaw District Council and read the signs at the car park.",
    [
      {
        heading: "Public car parks",
        paragraphs: [
          "Use the council's current parking pages to find public car park locations, tariffs, opening times and maximum stays. Confirm whether payment is by app, machine or another method before leaving your vehicle.",
        ],
      },
      {
        heading: "Accessible spaces and routes",
        paragraphs: [
          "Check the location and terms for accessible bays, including any permit requirements, and consider the step-free route from the car park to your destination. Contact the council if a specific facility is essential.",
        ],
      },
      {
        heading: "On-street restrictions",
        paragraphs: [
          "Local signs and road markings set the rules for the space where you park. Check restrictions, loading rules and time limits on arrival, and never rely on a general guide to override current signs.",
        ],
      },
    ],
    council,
  ),
  guide(
    "information",
    "defibrillator-locations",
    "Defibrillator locations in Retford",
    "Use current emergency-service information to find an AED and follow the operator's instructions.",
    "Automated external defibrillators (AEDs) can support a response to sudden cardiac arrest, but a location list can become inaccurate if a device is moved, inaccessible or out of service. In an emergency, call 999 and follow the call handler's directions.",
    [
      {
        heading: "In an emergency",
        paragraphs: [
          "Call 999, begin CPR if you can and follow the call handler's instructions. They can direct you to a nearby registered defibrillator and explain how to access it. Do not delay the emergency call while searching an unofficial list.",
        ],
      },
      {
        heading: "Check registered locations",
        paragraphs: [
          "Use the current national or emergency-service AED directory where available, and confirm any location details shown. Access may depend on the building being open or the cabinet being available.",
        ],
      },
      {
        heading: "Community device information",
        paragraphs: [
          "If you manage or discover a community AED, follow the device provider's process to register it and report maintenance needs. This independent guide does not maintain a live map of device status.",
        ],
      },
    ],
    { label: "The Circuit - national defibrillator network", url: "https://www.thecircuit.uk/" },
  ),
  guide(
    "information",
    "libraries",
    "Libraries in and around Retford",
    "Check current library locations, opening hours, services and access arrangements.",
    "Libraries offer more than book lending: services and activities can include digital access, events and local information. The county council's current library pages are the reliable source for locations, opening hours and what is available at each branch.",
    [
      {
        heading: "Check branch information",
        paragraphs: [
          "Confirm the current address, opening times, holiday changes and any temporary closures before making a trip. Do not assume every branch offers the same services or has the same staffed hours.",
        ],
      },
      {
        heading: "Explore services and events",
        paragraphs: [
          "Check the library catalogue and branch information for lending, computers, study space, activities and booking requirements. Ask the library directly about accessibility or support with a particular service.",
        ],
      },
      {
        heading: "Getting there",
        paragraphs: [
          "Plan your route and check parking or bus options if needed. If you are visiting for an event, confirm whether registration is required and whether the session is still running.",
        ],
      },
    ],
    county,
  ),
  guide(
    "information",
    "community-centres",
    "Community centres in Retford",
    "Find current community venues and check room hire, events and accessibility directly.",
    "Community centres host activities, meetings and local services, but venue use and schedules vary. Rather than rely on an out-of-date list, check the organiser or venue for current events, room hire and access information.",
    [
      {
        heading: "Find a suitable venue",
        paragraphs: [
          "Search local authority and community listings for venues in the area, then confirm who manages the building and whether the activity is still running. A listing may describe a facility but not confirm that it is open to casual visitors.",
        ],
      },
      {
        heading: "Ask the organiser",
        paragraphs: [
          "Check session dates, booking, fees, age ranges and what to bring. For room hire, ask about capacity, equipment, insurance, cancellation terms and whether the venue suits your access requirements.",
        ],
      },
      {
        heading: "Use shared spaces respectfully",
        paragraphs: [
          "Follow venue rules and leave rooms ready for the next group. If an event is cancelled or moved, the organiser is the best source for an update.",
        ],
      },
    ],
    county,
  ),
  guide(
    "information",
    "local-weather",
    "Local weather for Retford",
    "Check a current forecast and prepare for changing conditions around Retford.",
    "Weather affects everything from a canal walk to a train connection. This guide does not provide a live forecast; check a current weather service close to your visit and consider how conditions may affect the route you plan to take.",
    [
      {
        heading: "Use a current forecast",
        paragraphs: [
          "Check a reputable forecast for Retford and the wider area on the day, including rain, wind, temperature and any official warnings. Conditions can differ between the town centre and more exposed countryside routes.",
        ],
      },
      {
        heading: "Prepare for an outdoor visit",
        paragraphs: [
          "Wear layers and footwear suited to the ground, carry water in warm weather and check daylight before a longer walk. After heavy rain, towpaths and field paths may be muddy or less suitable.",
        ],
      },
      {
        heading: "Be ready to change plans",
        paragraphs: [
          "Keep an indoor alternative if you are planning an outdoor activity, and check with attractions about weather-related closures. Follow official warnings and avoid unsafe routes or floodwater.",
        ],
      },
    ],
    { label: "Met Office weather forecast", url: "https://www.metoffice.gov.uk/weather/forecast/" },
  ),
];
