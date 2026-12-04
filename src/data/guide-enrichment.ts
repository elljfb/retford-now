import type { Guide } from "./site";

type GuideSection = Guide["sections"][number];

export const guideEnrichment: Record<string, GuideSection[]> = {
  "explore/things-to-do": [
    {
      heading: "Pick an itinerary that fits your day",
      paragraphs: [
        "For a first visit, keep the day local: explore the market place and surrounding streets, then choose one main afternoon stop. King's Park suits a slower outdoor break; Bassetlaw Museum is a good option when you want local history indoors; the canal makes more sense when you have time for a walk and have checked your route. Trying to fit all three into a short visit can make the day feel rushed.",
        "If you arrive by train, the centre is walkable from the station. For places further out, check the return journey before you leave town rather than assuming a bus will be available when you are ready to head back.",
      ],
    },
    {
      heading: "A rainy-day version",
      paragraphs: [
        "Keep the town-centre walk short, check whether the museum is open, and allow time for a café or independent shop stop. Museum hours and exhibitions can change, so confirm them directly. If you have planned an outdoor walk, decide in advance what conditions would make you shorten or skip it; towpaths can be muddy after rain.",
      ],
    },
    {
      heading: "Make the day work for your group",
      paragraphs: [
        "With children, choose one outdoor stop and one short town-centre activity, and check toilets and seasonal play facilities in advance. If you have limited time, prioritise the centre and one attraction rather than adding a long canal walk. If walking distance or step-free access matters, check the route between each stop as well as the venue itself.",
        "A useful plan has a clear start, a flexible middle and a confirmed way home. Check the return train or bus, note where you can take a break and keep an indoor alternative for poor weather.",
      ],
    },
  ],
  "explore/kings-park": [
    {
      heading: "What is in the park",
      paragraphs: [
        "Bassetlaw District Council describes King's Park as a site of more than ten hectares, divided by the River Idle. The eastern side includes formal gardens, a rose garden, water features and an arboretum; the western side has play facilities, a skate park, a multi-use games area and a performance space. That mix makes the park suitable for both a quiet garden walk and a family visit, but the facilities are spread across the site.",
        "The council lists some facilities, including the water play area, bowling green, tennis courts and kiosk or public conveniences, as seasonal. Check the current park page before planning around any one of them.",
        "The council gives the park address as Chancery Lane, DN22 6DF, and says it is open to the public every day. Its page also describes the formal garden's rose beds, specimen trees, water garden and waterfall, which makes the eastern side a good choice for a slower stroll rather than a play-focused visit.",
      ],
    },
    {
      heading: "A route through the park",
      paragraphs: [
        "For a short visit, enter from the town side, follow a riverside path and choose either the formal gardens or the play area before returning the way you came. To see more of the park, allow extra time to cross between its two sides and pause at the gardens. A current map and the council's accessibility information will help you choose an appropriate route; do not assume every path or facility is step-free.",
      ],
    },
    {
      heading: "Seasonal planning and access",
      paragraphs: [
        "The council currently describes the water play area as a seasonal facility, generally open daily from 10am to 6pm between May and September. These dates and hours can change with maintenance or weather, so confirm them before travelling. The council links to an AccessAble guide for King's Park, which provides more detailed access information than a general town guide can.",
      ],
    },
    {
      heading: "Choose the part of the park that suits you",
      paragraphs: [
        "For a peaceful visit, spend time in the formal gardens, rose garden and planted areas east of the river. Families looking for play facilities should head to the western parkland, where the council lists a play area, seasonal water-and-sand play, skate park and multi-use games area. The performance space also hosts events, but check the council's events diary for what is actually scheduled.",
        "The different areas mean that a quick stop can focus on one side, while seeing the whole park takes longer. Check the council's visitor information for current facilities, seasonal openings and the linked AccessAble guide before you decide how much time to allow.",
      ],
    },
  ],
  "explore/chesterfield-canal": [
    {
      heading: "The Cuckoo Way",
      paragraphs: [
        "The towpath route is known as the Cuckoo Way. The Chesterfield Canal Trust describes it as a 46-mile, waymarked route following the canal between Chesterfield and West Stockwith, with downloadable walk guides for different sections. That is a long-distance route, not a single short stroll: choose a section that suits your time and fitness rather than setting out to walk the whole canal.",
        "Use the Trust's walking information to identify access points and section distances. If you are unfamiliar with the area, download or print the route before leaving and note where you can safely end the walk.",
      ],
    },
    {
      heading: "Choosing a section and return journey",
      paragraphs: [
        "A towpath walk can be linear, so decide how you will get back to your starting point before you set off. Check local bus times for the actual date, but do not assume a service runs frequently or late. If public transport is unsuitable, arrange a lift or plan to retrace your steps and keep the walk shorter.",
        "Towpath surfaces and access vary. Recent rain can make some stretches muddy, and narrow paths may be shared with cyclists and boat users. Check current notices from the canal organisations, wear footwear for the conditions and allow more time than a road-distance estimate might suggest.",
      ],
    },
    {
      heading: "Enjoying the canal responsibly",
      paragraphs: [
        "The canal is both a heritage waterway and a living habitat. Keep to public paths, leave gates as you find them, keep dogs under control and give wildlife and moored boats space. Do not enter the water or climb on locks and other structures. The Canal Trust's route pages are also the place to check restoration updates, events and any temporary restrictions.",
      ],
    },
    {
      heading: "Turn a route into a manageable walk",
      paragraphs: [
        "Choose a distance that leaves enough time to stop, navigate and return. A two-hour walk is not simply twice the time of a one-hour route if it requires a bus connection or a different start and finish. Check the Trust's walking guides for section maps, then compare the start point with your transport plan.",
        "Tell someone your route if walking alone, carry water and a charged phone, and check daylight and weather. If the towpath is muddy, flooded or closed, do not try to bypass a closure through private land; choose another section or postpone the walk.",
      ],
    },
  ],
  "explore/bassetlaw-museum": [
    {
      heading: "Opening hours and special visits",
      paragraphs: [
        "Bassetlaw Museum currently lists term-time opening from Monday to Saturday, 10am to 4:45pm, and the same Monday-to-Saturday hours during Nottinghamshire school holidays. It lists Sundays, Christmas and bank holidays as closed. Check the museum's own visitor information before setting off, as hours, exhibitions and temporary closures can change.",
      ],
    },
    {
      heading: "Make the visit more than a quick stop",
      paragraphs: [
        "Choose a theme that connects the museum visit to the rest of Retford: local people, work and trade, changes to the town, or the waterways and transport links in the district. Take note of exhibition titles or collection references you want to follow up, then continue your walk through the centre with those questions in mind.",
        "If you need information about step-free access, toilets, group visits or a specific exhibition, contact the museum directly. General opening hours do not confirm that every room, facility or event is available on a particular day.",
      ],
    },
  ],
  "explore/idle-valley-nature-reserve": [
    {
      heading: "What you will find there",
      paragraphs: [
        "Nottinghamshire Wildlife Trust describes Idle Valley as a 375-hectare network of lakes, wetlands, grassland and scrub. The reserve has four designated walking routes and is noted for birdlife; what you see changes with the season, so treat wildlife sightings as a possibility rather than a promise.",
        "The Trust's current visitor information lists free access, with a suggested £3 parking donation. It also lists a visitor centre café, toilets during centre opening hours, picnic benches and bicycle parking. Check the Trust's page before travelling because parking and facility details can change.",
      ],
    },
    {
      heading: "Access, dogs and wildlife",
      paragraphs: [
        "The Trust says that many trails are suitable for pushchairs and wheelchairs and that disabled parking is available, but not every route should be assumed suitable. Contact the reserve for advice about a particular path or access requirement.",
        "The reserve has grazing cattle and sheep in some areas. The Trust asks visitors to keep to paths and keep dogs on leads near grazing animals; follow signs and instructions from reserve staff throughout your visit.",
      ],
    },
    {
      heading: "Opening times and getting there",
      paragraphs: [
        "The Trust currently lists the visitor centre and café as open seven days a week, 9am–4pm, with food served until 3:30pm. It lists seasonal car-park hours of 9am–7pm in summer and 9am–5pm in winter, and says the centre closes on Christmas Day. Check the official page for current hours before setting off.",
        "The reserve is outside the town-centre walking area. Plan the journey to the entrance and back, including transport home if you are not driving, and allow time for the route you choose once on site.",
      ],
    },
    {
      heading: "What might you see?",
      paragraphs: [
        "The Wildlife Trust describes Idle Valley as one of the region's rich birdwatching sites. Its visitor information mentions gadwall and little grebe in winter and breeding wading birds such as little ringed plover and redshank in spring and summer. Wildlife is never guaranteed, so move quietly, give animals space and use the site's seasonal information to set expectations.",
        "A pair of binoculars can make distant birds easier to observe, but you do not need specialist equipment to enjoy the lakes and changing landscape. Stay on marked routes and avoid disturbing nesting or grazing wildlife.",
      ],
    },
  ],
  "explore/attractions": [
    {
      heading: "Choose attractions by location",
      paragraphs: [
        "For a walkable day, combine the market place, nearby historic streets and King's Park. Bassetlaw Museum is another central heritage stop; confirm that it is open and check the current exhibition before travelling. The canal and destinations on the edge of town need a separate transport and return plan.",
        "This distinction matters when you are planning without a car: a place in the wider Retford area may not be a quick walk from the railway station. Check the door-to-door route rather than relying on a broad distance description.",
      ],
    },
    {
      heading: "Check what makes a visit worthwhile",
      paragraphs: [
        "Before choosing an attraction, look for the specific experience you want: time outdoors, a local-history exhibition, family play or a longer waterside walk. Then check opening days, seasonal facilities, booking requirements, access and nearby refreshments with the venue or responsible organisation.",
        "If weather or a closure would change your day, keep a second option within easy reach. A market-town walk and a park visit can still make a pleasant outing even when a particular attraction is unavailable.",
      ],
    },
  ],
  "explore/parks-and-green-spaces": [
    {
      heading: "A contrast within King's Park",
      paragraphs: [
        "King's Park is not one uniform lawn: Bassetlaw District Council describes formal gardens on the eastern side of the River Idle and a more active parkland area to the west. The formal side includes gardens and planted areas, while the other side includes play and recreation facilities. Plan for the distance between them if you want to see both.",
        "The council lists the water play area, bowling green, tennis courts and kiosk or public conveniences as seasonal. Check current details before making a journey around one of these facilities.",
      ],
    },
    {
      heading: "Beyond the town's main park",
      paragraphs: [
        "For a longer outdoor visit, consider a section of the Chesterfield Canal or a reserve in the wider district. These are different experiences from a managed town park: route surfaces, wildlife sensitivities, facilities and transport home need more planning.",
        "Use the relevant council or site manager information for any temporary closure or access notice. Carry water, take litter home and stay on public paths, particularly where routes cross working land or sensitive habitat.",
      ],
    },
  ],
  "explore/walking-routes": [
    {
      heading: "Three useful starting points",
      paragraphs: [
        "For a short walk, begin at the market place and make a loop through the town centre. For a green-space break, add King's Park and choose either the formal gardens or the play area depending on your group. For a longer outing, use the Chesterfield Canal Trust's Cuckoo Way information to select a section and identify a return plan.",
        "These options have different surfaces and levels of planning. A town-centre route uses streets and crossings; a canal walk may be muddy, narrow or shared with cyclists. Choose the route for the people taking it, not just its distance.",
      ],
    },
    {
      heading: "Estimate time realistically",
      paragraphs: [
        "A map's distance does not include stops, crossings, uneven surfaces or the time needed to return to the start. Add a buffer for resting and navigation, and check daylight before a longer walk. If you have mobility requirements, verify gradients, gates, seating and path surfaces with a detailed access guide.",
        "Save a route offline or carry a printed map if you are walking beyond the centre. Tell someone your plan for a longer solo walk and turn back if conditions are worse than expected.",
      ],
    },
  ],
  "explore/free-things-to-do": [
    {
      heading: "A no-ticket town-centre day",
      paragraphs: [
        "Walk around the market place and nearby streets, then continue to King's Park for the gardens or a free-to-enjoy public space. The council describes the tennis courts as available for informal use free of charge during summer months, but check whether courts are open and available on the day before planning around a game.",
        "The market itself is a public-space experience, but stall availability and market arrangements change. Confirm the current schedule if seeing the market is the main reason for your visit.",
      ],
    },
    {
      heading: "Free does not always mean cost-free",
      paragraphs: [
        "Include transport, parking, refreshments and any optional activity in your budget. A canal walk can have no admission charge but still require a bus, lift or parking. Check the length and surface of the route before choosing it, especially if travelling with children or anyone who needs a predictable return.",
        "Museum entry, events and seasonal facilities may have different arrangements. Confirm admission directly rather than assuming a venue or special event is free.",
      ],
    },
  ],
  "explore/places-to-visit-near-retford": [
    {
      heading: "Choose an outing that matches your transport",
      paragraphs: [
        "Nearby does not always mean easy to reach without a car. Before selecting a village, reserve or heritage destination, check the exact public-transport service for your date and the distance from the stop to the entrance. Rural services may be limited, particularly on Sundays and in the evening.",
        "For a canal outing, use a section of the Cuckoo Way and check the canal organisation's access information. For a nature reserve or museum, use the site's own visitor information for opening, parking, facilities and any conservation notices.",
      ],
    },
    {
      heading: "Build a trip around one main destination",
      paragraphs: [
        "Pick one main destination and add a nearby stop only if the connections are practical. Check the return journey before you leave, and keep a plan for what you will do if the weather changes or a service is cancelled.",
        "When travelling by car, compare the total driving and parking plan; when using public transport, include the walk at each end. This helps avoid an itinerary that looks close on a map but is difficult to complete comfortably.",
      ],
    },
  ],
  "living/living-in-retford": [
    {
      heading: "Try the routine before you commit",
      paragraphs: [
        "A town can feel very different on a viewing day from how it feels during an ordinary week. If you are considering a move, visit at the times you would travel to work or school, walk to the nearest shops and green space, and check the return trip. For rail commuting, compare the timetable and fares for the exact days and times you expect to travel, including disruption and the walk to the station.",
        "If a household depends on a car, test the route to regular destinations and check parking at the actual property. If you hope to manage without one, check how often the bus runs outside peak periods and on weekends.",
      ],
    },
    {
      heading: "Compare specific homes, not broad impressions",
      paragraphs: [
        "Neighbourhood labels can hide meaningful differences between streets. For each property, check council tax, broadband availability, mobile reception, flood-risk information and the walking route to services you use. Ask the relevant school about admissions rather than assuming that a nearby home guarantees a place.",
        "A useful comparison is a simple weekly map: mark work, school, food shopping, healthcare and recreation, then calculate realistic door-to-door travel for each address. This is more informative than relying on a general claim that the town is convenient or well connected.",
      ],
    },
    {
      heading: "Balance convenience against your priorities",
      paragraphs: [
        "A central address may make some errands easier on foot, while a home farther out could suit someone who values a quieter setting or has a car. Those are not guarantees about any particular street: visit the actual area, test the journeys and compare the trade-offs that matter to your household.",
        "Before deciding, list the services you rely on and confirm their current availability—school places, GP registration, childcare, buses and broadband are all address- or provider-specific. Include the cost and time of getting to services in your monthly budget.",
      ],
    },
  ],
  "visit/getting-to-retford": [
    {
      heading: "The station and last mile",
      paragraphs: [
        "Retford station is on Station Road, close enough to walk to the town centre for many visitors. National Rail currently lists step-free access to all platforms, lifts, toilets, accessible and Changing Places toilets, and baby-changing facilities. Facilities and staffing hours can change; consult the live station page if a specific feature is important to your journey.",
        "National Rail lists the station address as Station Road, Retford, Nottinghamshire, DN22 7DE. The station is managed by LNER. Check live service and station information on the day, especially if your plan depends on a lift, staffed facility or a close onward connection.",
        "If you have luggage, mobility needs or an onward appointment, check the station-to-destination route and allow time for the walk. A rail ticket to Retford does not automatically include an onward bus or local connection.",
      ],
    },
    {
      heading: "Arriving by bus or car",
      paragraphs: [
        "For bus travel, check the operator's timetable for the date and direction you need, not just a route map. Some connections are less frequent in the evening and on Sundays. For drivers, identify a public car park and check its current charges and time limits before leaving home.",
        "If you are visiting a specific attraction outside the centre, check its own directions and access information. A place described as near Retford may still require a separate journey from the station or town centre.",
      ],
    },
  ],
  "visit/how-to-get-to-retford": [
    {
      heading: "The station and last mile",
      paragraphs: [
        "Retford station is on Station Road, close enough to walk to the town centre for many visitors. National Rail currently lists step-free access to all platforms, lifts, toilets, accessible and Changing Places toilets, and baby-changing facilities. Facilities and staffing hours can change; consult the live station page if a specific feature is important to your journey.",
        "National Rail lists the station address as Station Road, Retford, Nottinghamshire, DN22 7DE. The station is managed by LNER. Check live service and station information on the day, especially if your plan depends on a lift, staffed facility or a close onward connection.",
        "If you have luggage, mobility needs or an onward appointment, check the station-to-destination route and allow time for the walk. A rail ticket to Retford does not automatically include an onward bus or local connection.",
      ],
    },
    {
      heading: "Arriving by bus or car",
      paragraphs: [
        "For bus travel, check the operator's timetable for the date and direction you need, not just a route map. Some connections are less frequent in the evening and on Sundays. For drivers, identify a public car park and check its current charges and time limits before leaving home.",
        "If you are visiting a specific attraction outside the centre, check its own directions and access information. A place described as near Retford may still require a separate journey from the station or town centre.",
        "When comparing routes, include the full door-to-door journey: getting to your departure station, any changes, the walk from Retford station and the return trip. Check whether your ticket is valid on the train you intend to use and whether a connection has enough time for a delay. If you drive, note the car park's closing time and payment method as well as its location.",
      ],
    },
    {
      heading: "Plan the complete journey",
      paragraphs: [
        "Check the date and time of the outbound and return journeys together. Weekend and public-holiday services may differ, and an attraction outside the centre can require an extra connection. If you have a timed booking, leave a buffer for delays and for walking between platforms, stops and destinations.",
        "Save your ticket and journey details offline if you may have limited signal. For anyone who needs assistance, step-free access or a specific facility, confirm arrangements with the transport operator before travel and again if there is disruption.",
      ],
    },
  ],
  "visit/retford-market": [
    {
      heading: "Make a market visit part of a full day",
      paragraphs: [
        "The market place works well as a starting point for a wider town-centre visit. Browse the stalls if trading is taking place, then explore nearby shops and streets or walk towards King's Park. This gives you a worthwhile visit even if a particular trader is absent.",
        "If you are travelling for a specific stall, product or event, verify it with the organiser or trader first. Market arrangements, public holidays and weather can affect what is operating on the day.",
      ],
    },
    {
      heading: "Arrival and practical details",
      paragraphs: [
        "The town centre is within walking distance of Retford station. If driving, check the district council's current parking information for charges, time limits and accessible spaces. Arrive with enough time to find your way around rather than planning a tight connection after browsing.",
        "Check current market notices before setting out, and remember that a market schedule does not guarantee every stall will be present at every session.",
        "If the market is the main reason for your visit, check the organiser's latest notice close to the date and consider arriving earlier in the day. For a more relaxed trip, plan a second stop nearby so your visit still works if a stall is absent or the weather changes.",
      ],
    },
    {
      heading: "Browse with an open plan",
      paragraphs: [
        "A market can change from one session to another as traders, weather and events vary. Go with a general idea of what you would like to find, but do not rely on a particular stall unless you have checked with the organiser. If you do discover a business you like, ask the trader about its regular schedule or other ways to buy.",
        "Give yourself time to look beyond the stalls. The nearby streets, local shops and places to eat help make the market part of a broader visit rather than the only reason to come into town.",
      ],
    },
  ],
  "visit/trains": [
    {
      heading: "Retford station facilities",
      paragraphs: [
        "National Rail lists Retford station at Station Road, DN22 7DE, with step-free access to all platforms and lifts. It also lists toilets, accessible toilets, a Changing Places toilet and baby-changing facilities. Station opening and staffing hours differ by day, so check the station page for the latest details and contact the operator if you need assistance.",
        "The platforms are at, below and above the station's main entrance level, making the lift information particularly useful for passengers planning an accessible journey. Confirm any service disruption or lift status before travelling.",
      ],
    },
    {
      heading: "Tickets, changes and disruption",
      paragraphs: [
        "Compare the full journey rather than just the train to Retford: a cheaper fare may have restrictions, and a connection can make the trip vulnerable to delays. Check ticket conditions, engineering work and live running information on National Rail. If your onward plan depends on a specific arrival time, leave a buffer.",
        "For station assistance, use the relevant train operator's current booking guidance. Facilities, opening hours and arrangements are operational details and can change after this guide is written.",
      ],
    },
  ],
  "visit/buses": [
    {
      heading: "Read a timetable before you leave",
      paragraphs: [
        "Check the operator's timetable for the exact stop, direction and service date. A route may operate only on certain weekdays, have a reduced Saturday timetable or not run on Sundays and public holidays. Journey-planner results can be useful, but compare them with the operator's current service updates when timing matters.",
        "If travelling from Retford to a rural destination, check the return service before boarding the outbound bus. Some destinations have few alternatives if a connection is missed.",
      ],
    },
    {
      heading: "Stops, fares and accessibility",
      paragraphs: [
        "Confirm where the bus stops relative to your destination and whether you need to walk along roads without a pavement. Check current fares, payment options, concession rules and accessibility information with the operator. If you need a wheelchair space, assistance or a particular vehicle feature, contact the operator in advance.",
        "Keep a backup plan for disruption, especially when connecting to a train or attending a timed appointment. Local routes and operators can change, so an old printed timetable or third-party listing may no longer be valid.",
      ],
    },
  ],
  "visit/car-parking": [
    {
      heading: "Choose parking by the stop you need",
      paragraphs: [
        "Before setting off, use Bassetlaw District Council's parking information to compare car park locations, tariffs, payment methods and maximum stays. Pick a car park based on your destination and the distance you are comfortable walking, not just the first space shown in a map app.",
        "If you are visiting on a market day or during an event, allow extra time and have a second option. Do not assume a space will be available or that an online third-party listing shows current charges.",
      ],
    },
    {
      heading: "Accessible parking and restrictions",
      paragraphs: [
        "Check the number and location of accessible bays, their terms and the route from the car park to the town centre. If a particular surface, crossing or step-free route matters to you, confirm it directly with the council or consult an access guide.",
        "On arrival, read the signs for the space you actually use. Local restrictions, payment instructions and time limits can change, and the signs on site take precedence over a general guide.",
        "If your first choice is full, use the council's current list to identify another public car park before circling the centre. Do not park in a permit or time-restricted space based on an assumption that it is available to visitors. For a short visit, compare the cost and convenience of parking with the train or bus option.",
      ],
    },
  ],
  "visit/public-toilets": [
    {
      heading: "Plan facilities around your route",
      paragraphs: [
        "If toilet access is important, identify a confirmed facility before you leave and check its opening times for the day. Do not assume that a park kiosk, café, station or shop provides public toilets or allows non-customers to use them.",
        "King's Park's council page lists public conveniences among the park facilities, while also marking some features as seasonal. Confirm the current opening arrangements, particularly outside the warmer months or if travelling specifically for an accessible facility.",
      ],
    },
    {
      heading: "Accessible and changing facilities",
      paragraphs: [
        "The details matter: a listing may not tell you whether there is step-free access, an accessible toilet, baby-changing or a Changing Places facility. National Rail currently lists accessible, Changing Places and baby-changing toilets at Retford station; check the station page for current availability and hours.",
        "For other venues, contact the operator directly. If a facility is essential, carry a backup plan in case it is closed for maintenance or is not accessible in the way you need.",
      ],
    },
  ],
  "visit/accessible-retford": [
    {
      heading: "Use access guides for individual stops",
      paragraphs: [
        "Bassetlaw District Council links to a dedicated AccessAble guide for King's Park. National Rail's Retford station page lists step-free access to all platforms, lifts and accessible toilet facilities. These are useful starting points, but conditions and equipment availability can change; check the current operator information before travelling.",
        "For museums, cafés and other venues, ask specific questions about entrance widths, steps, toilets, seating, quiet spaces, assistance animals and temporary works. Describe the access features you need rather than relying on a general label such as 'accessible'.",
      ],
    },
    {
      heading: "Plan the journey between places",
      paragraphs: [
        "Access is a door-to-door issue. Check the route from the station or parking space to each destination, including crossings, gradients, paving and places to rest. A step-free platform does not guarantee that the pavement outside the station or the route to a venue is suitable for everyone.",
        "Allow extra time and have a backup in case of a lift outage, roadworks or a venue change. AccessAble and venue staff can provide more detailed information than a general visitor guide.",
        "When contacting a venue, explain whether you use a wheelchair, walking aid, sensory support or need a quiet space, and ask about the specific part of the visit that may be difficult. If an answer is unclear, request measurements, photographs or a written description before you travel.",
      ],
    },
  ],
  "visit/visitor-guide": [
    {
      heading: "A first-time visitor's checklist",
      paragraphs: [
        "Before travelling, decide whether your priority is the town centre, a park, local history or a longer walk. Check the market schedule if you want to visit on market day, confirm the museum's current opening arrangements and check the weather and route conditions if heading to the canal.",
        "Save the return train or bus details and decide where you will eat. If you need step-free access or a specific facility, confirm it with the station, venue or council rather than assuming it is available.",
      ],
    },
    {
      heading: "Getting around once you arrive",
      paragraphs: [
        "The centre can be explored on foot, with King's Park a natural addition for visitors who want green space. The canal and destinations farther out need separate route planning. Keep the day flexible: a market, museum or seasonal feature may not operate every day, and small businesses can have variable hours.",
      ],
    },
  ],
  "visit/day-out-in-retford": [
    {
      heading: "A flexible morning-to-afternoon plan",
      paragraphs: [
        "Start in the town centre and spend the morning around the market place. If the market is not running on your date, use the time to explore the surrounding streets and independent businesses instead. Check individual shop hours if you have a specific destination in mind.",
        "After lunch, choose one main activity. King's Park works for an easy outdoor break; Bassetlaw Museum suits visitors interested in local history; a canal walk needs more time and a planned return journey. Confirm openings and route conditions before you commit.",
      ],
    },
    {
      heading: "Make the day work in practice",
      paragraphs: [
        "If arriving by train, check the return service before you start the afternoon activity. For drivers, verify the current car park tariff and time limit. Families and visitors with access needs should check toilets, rest stops, path surfaces and facility availability in advance.",
        "Do not try to cover every attraction in a single day. One or two stops with time for a meal and an unhurried walk will usually make a more comfortable first visit.",
      ],
    },
  ],
  "visit/weekend-in-retford": [
    {
      heading: "Day one: town centre and park",
      paragraphs: [
        "Use the first day to get your bearings. Explore the market place and nearby streets, then walk to King's Park for the gardens or play facilities that are open during your visit. Check seasonal features, including water play, with Bassetlaw District Council before planning around them.",
        "Book a meal only after checking current opening and booking arrangements. Independent venues may have different hours on Sundays and public holidays.",
      ],
    },
    {
      heading: "Day two: museum or canal",
      paragraphs: [
        "Choose the museum for a more focused local-history day, or pick a manageable stretch of canal for an outdoor visit. The museum's published schedule currently varies between term time and school holidays, so confirm the latest hours directly. For a canal walk, use the Canal Trust's Cuckoo Way guides and decide how you will return before setting out.",
        "Check Sunday rail and bus services, accommodation check-out times and luggage arrangements. A relaxed plan with one main activity each day is more resilient to weather and timetable changes than an overfilled itinerary.",
      ],
    },
  ],
  "visit/where-to-stay": [
    {
      heading: "Think about transport before booking",
      paragraphs: [
        "If you will arrive by train, check the walking route from the station, luggage needs and late arrival arrangements. If staying outside the centre, check the last bus or other way to return in the evening; a location that looks close on a map can still be inconvenient without a car.",
        "For visitors planning a canal walk or a countryside day, compare accommodation locations with the actual route start and finish rather than assuming every attraction is within walking distance.",
      ],
    },
    {
      heading: "Questions worth asking the property",
      paragraphs: [
        "Confirm check-in and check-out times, cancellation terms, parking, breakfast, storage for bicycles and any fees before paying. For accessibility, ask about the route from the entrance to the room, bathroom layout, step-free access and parking. If a detail is essential, request confirmation in writing.",
        "Use recent reviews as prompts for questions, not as a substitute for checking with the property. Availability, facilities and prices can change between booking platforms and the provider's own information.",
      ],
    },
  ],
  "living/schools-and-education": [
    {
      heading: "Admissions are address- and year-specific",
      paragraphs: [
        "A home's distance from a school does not guarantee an offer. Check Nottinghamshire County Council's current admissions policy, application deadlines and published allocation information for the year and age group you need. Rules and available places can change each year.",
        "If you are moving into the area, contact the admissions team about in-year applications and the documents required. Do not rely on a property listing, informal catchment map or verbal assurance as confirmation of a school place.",
      ],
    },
    {
      heading: "Compare the journey as well as the school",
      paragraphs: [
        "Visit schools and read their current published information, inspection reports and policies. Ask about special educational needs provision, pastoral support, wraparound care, meals and transition arrangements if these matter to your child.",
        "Test the journey from the specific home at school-run time. Consider walking routes, crossings, parking and the return trip, and check whether any school transport is available and whether your child meets its current eligibility rules.",
      ],
    },
  ],
  "living/healthcare": [
    {
      heading: "Register before you need an appointment",
      paragraphs: [
        "If you move to Retford, use the NHS service finder to identify nearby GP and dental services, then check whether they accept registrations and serve your postcode. Practice availability and catchment areas can change; proximity alone does not confirm eligibility.",
        "Ask a new practice how to transfer records and manage repeat prescriptions. If you rely on regular medication or treatment, arrange the transition early and confirm the supply plan with your current and new providers.",
      ],
    },
    {
      heading: "Choose the appropriate route for care",
      paragraphs: [
        "Use your GP for routine care, NHS 111 for urgent medical advice when it is not a life-threatening emergency, and 999 for an immediate emergency. The NHS service finder provides current service details; a local guide should not substitute for clinical triage.",
        "For hospital appointments, follow the instructions in your referral or appointment letter. The nearest hospital may not provide the specialty or walk-in service you need, so verify the destination with the NHS or the provider before travelling.",
      ],
    },
  ],
  "living/recycling-and-bin-collections": [
    {
      heading: "Bassetlaw's collection information",
      paragraphs: [
        "Bassetlaw District Council provides a postcode lookup for collection days and separate guidance on recycling, household waste, glass and garden waste. Use the lookup for your own address; collection days can differ between neighbouring streets and may change around holidays or service updates.",
        "The council also explains how to report a missed collection, request a replacement container and arrange an assisted collection. Check the relevant criteria and reporting window before submitting a request.",
      ],
    },
    {
      heading: "Sort waste by the local rules",
      paragraphs: [
        "Do not assume that an item belongs in a particular bin because another council accepts it. Check Bassetlaw's current 'what bin does it go in?' information, including rules for glass and garden waste, and follow any preparation instructions.",
        "Batteries, electricals, chemicals, sharps and other specialist waste may need separate handling. Use the council's designated service or a suitable specialist facility; never place hazardous items in a household bin unless the official guidance explicitly permits it.",
      ],
    },
    {
      heading: "Moving into a new home?",
      paragraphs: [
        "Look up the collection day for your new postcode and check which containers are provided at that address. Do not assume the previous occupant's bins, garden-waste subscription or collection arrangements transfer automatically.",
        "The council also publishes information about replacement or damaged containers, assisted collections and missed collections. Use the relevant service page to check eligibility and request steps.",
      ],
    },
  ],
  "living/parks-and-playgrounds": [
    {
      heading: "King's Park has different kinds of play",
      paragraphs: [
        "The council describes a children's play area, water-and-sand play, a skate park and a multi-use ball court at King's Park. The water play area is seasonal, and facilities can close for maintenance or weather. Check current park notices if the visit depends on a particular activity.",
        "The park is divided by the River Idle, so allow time to move between the formal gardens and the play facilities on the other side. Consider the route, supervision and proximity to water when planning with children.",
      ],
    },
    {
      heading: "Choosing a playground closer to home",
      paragraphs: [
        "Bassetlaw District Council lists playground locations and some information about intended age ranges and facilities. Review the current list and confirm the site is suitable for your child's age and needs; equipment and conditions can change.",
        "Bring water, check the weather and supervise children around play equipment, paths and water. If step-free access, accessible play equipment or toilets are essential, ask the council for current details rather than relying on a general playground listing.",
      ],
    },
  ],
  "living/public-services": [
    {
      heading: "Which council should I contact?",
      paragraphs: [
        "A useful starting distinction is district versus county services. Bassetlaw District Council publishes information on waste collections, parking and parks; Nottinghamshire County Council covers services such as highways and libraries. Responsibility can be more specific than this overview, so use the authority's service finder for the exact issue.",
        "If your concern involves a road hazard, identify whether it is a county road or another managed route before reporting it. Providing the exact location and a clear description helps the responsible team assess the issue.",
      ],
    },
    {
      heading: "Keep track of a request",
      paragraphs: [
        "Use official contact forms and keep the reference number and date of your report. Check the service's published response times and required evidence before following up. For immediate danger or a medical emergency, do not wait for a routine council response; use emergency channels.",
      ],
    },
  ],
  "town-guide/retford-town-centre": [
    {
      heading: "A walkable way to get your bearings",
      paragraphs: [
        "Start at the market place and explore the streets around it before choosing a direction. The town centre is compact enough to browse on foot, and King's Park offers a nearby change of pace. If you are arriving at the railway station, check a current map for a walking route that suits your mobility and luggage.",
        "Rather than expect every shop to be open, pick one or two businesses to check in advance and use the rest of the walk to discover the centre. Smaller businesses may close earlier or operate different hours on particular days.",
      ],
    },
    {
      heading: "Parking, facilities and a comfortable visit",
      paragraphs: [
        "Check Bassetlaw District Council's current car-park information for tariffs, time limits and accessible bays. If public toilets or a specific access feature are important, confirm the current details before travelling.",
        "The centre's character is best appreciated without rushing. Leave room for a café stop, a market browse if one is operating, or an unplanned detour along a side street. Verify any event or market arrangements with the council before making them the focus of your visit.",
        "A simple first-visit loop is to orient yourself at the market place, explore the surrounding streets, pause for refreshments and then continue to King's Park if you have time. Keep the route flexible: shop hours vary and the most interesting stop may be one you did not plan.",
      ],
    },
    {
      heading: "A town-centre visit at your own pace",
      paragraphs: [
        "Retford is better explored by noticing how the centre fits together than by trying to tick off a long list. Use the market place as your reference point, explore the side streets, then decide whether you have time for a park or museum stop. This approach works particularly well if you arrive by train and want to keep the day walkable.",
        "For a specific shop, meal or attraction, check its own opening and access details. Keep a little flexibility around lunch and your return journey; that makes the visit more enjoyable and less dependent on every business being open at the same time.",
      ],
    },
  ],
  "town-guide/shops": [
    {
      heading: "Plan the shop visits that matter",
      paragraphs: [
        "If you are travelling for a particular item, service or collection, check the business's own current information or contact it directly. Smaller shops may have shorter hours than larger retailers, change their schedule around holidays or need advance notice for a service.",
        "For a general browse, start at the market place and explore the surrounding streets on foot. Keep some flexibility in the route: a business listing may be out of date, while a walk can still introduce you to other local services and shops.",
      ],
    },
    {
      heading: "A more useful town-centre trip",
      paragraphs: [
        "Group errands by location and allow time for a break. Check the market schedule if you want to combine it with shopping, then verify parking or public transport for the time you plan to arrive. If mobility or step-free access is important, ask individual businesses about their entrance and facilities.",
      ],
    },
  ],
  "town-guide/independent-shops": [
    {
      heading: "How to discover what's open",
      paragraphs: [
        "Independent businesses can have more varied hours than chain stores, and some keep their most current updates on their own website or social media page. Check directly if you are making a special trip, especially for a product, service or appointment.",
        "Walking the streets around the market place is often the best way to notice smaller shops that do not appear in a high-street directory. Treat a quiet street as a reason to browse patiently, not as evidence that the shops have closed.",
      ],
    },
    {
      heading: "Spend locally with confidence",
      paragraphs: [
        "For higher-value purchases or booked services, ask about returns, guarantees, deposits and payment terms before committing. For services that require a qualification, check the relevant professional register. These steps are useful anywhere, and particularly helpful when you are trying a new business for the first time.",
      ],
    },
  ],
  "town-guide/markets": [
    {
      heading: "Check the market before travelling",
      paragraphs: [
        "A market visit depends on the current schedule and the traders attending that day. Check Bassetlaw District Council's market information or current local notices before making a special trip. Bank holidays, weather, event days and operational changes can affect the normal arrangement.",
        "If you are looking for a particular product or stallholder, seek confirmation from the organiser or trader rather than assuming every stall appears at each market.",
      ],
    },
    {
      heading: "Make the most of the town around it",
      paragraphs: [
        "Treat the market place as the beginning of a wider visit. Browse the nearby streets, look for independent businesses and plan a meal or a walk to King's Park. This makes the day worthwhile even if a particular stall is absent.",
        "Check parking and public transport for the date, and allow extra time if the centre is busier than usual. The council's current information is more reliable for charges and restrictions than an old visitor listing.",
      ],
    },
  ],
  "town-guide/shopping-in-retford": [
    {
      heading: "Plan around the kinds of shops you need",
      paragraphs: [
        "For a practical trip, separate essential errands from browsing. Check whether the shop you need is open, whether it has the item or service you want, and whether you need to book or order in advance. This is especially helpful if you are travelling from outside town for a specialist business.",
        "If you have flexibility, explore the surrounding streets rather than limiting your visit to one block. Independent shops can have shorter opening hours than larger retailers, and a quiet high street does not necessarily mean a business has closed.",
      ],
    },
    {
      heading: "Combine shopping with the wider centre",
      paragraphs: [
        "The market place is a convenient reference point for arranging a meeting or planning a walking route. Check the current market schedule if you want to combine shopping with a market visit, then add a café break or a walk to King's Park.",
        "Before driving, check the council's parking information and consider how long you will need. If using public transport, plan the return journey with enough time for your purchases and any connections.",
      ],
    },
  ],
  "town-guide/cafes": [
    {
      heading: "Finding a useful stop on your route",
      paragraphs: [
        "Choose a café location based on the rest of your day: the market place and nearby streets work for a town-centre browse, while a stop near your route can break up a walk. Check opening hours on the day, especially if visiting early, late or on a Sunday.",
        "If you are meeting someone, agree on a named venue rather than a general area. Smaller cafés may have limited seating at busy times or change their hours seasonally.",
      ],
    },
    {
      heading: "Dietary needs and accessibility",
      paragraphs: [
        "Ask the café directly about ingredients, allergen controls, dietary options, step-free access, toilets and seating. Menus and kitchen practices can change, so an old online menu is not enough if you have an allergy or an access requirement.",
        "For a group, call ahead about table availability, high chairs or space for a wheelchair or buggy. Confirm whether the venue can accommodate the arrangement before making it the centre of your plan.",
      ],
    },
  ],
  "town-guide/restaurants": [
    {
      heading: "Match the restaurant to the plan",
      paragraphs: [
        "Consider where you will be before and after the meal. If you are catching a train, leave enough time to walk back to the station and allow for service delays. If you are visiting on market day or during an event, booking ahead may be sensible, but check the restaurant's own current advice.",
        "For a group meal, confirm table size, service times and any deposit or cancellation terms before booking. Opening hours shown on third-party listings can lag behind changes made by the restaurant.",
      ],
    },
    {
      heading: "Dietary requirements and value",
      paragraphs: [
        "Contact the restaurant directly about allergies and dietary needs, and ask how ingredients and cross-contact are managed. Confirm the current menu and prices rather than relying on an old photograph or review.",
        "If budget is important, check whether a set menu, lunch service or child portion is currently offered. Availability varies by day and season; only the venue can confirm what will be served when you visit.",
      ],
    },
  ],
  "town-guide/markets": [
    {
      heading: "Check the market before travelling",
      paragraphs: [
        "A market visit depends on the current schedule and the traders attending that day. Check Bassetlaw District Council's market information or current local notices before making a special trip. Bank holidays, weather, event days and operational changes can affect the normal arrangement.",
        "If you are looking for a particular product or stallholder, seek confirmation from the organiser or trader rather than assuming every stall appears at each market.",
      ],
    },
    {
      heading: "Make the most of the town around it",
      paragraphs: [
        "Treat the market place as the beginning of a wider visit. Browse the nearby streets, look for independent businesses and plan a meal or a walk to King's Park. This makes the day worthwhile even if a particular stall is absent.",
        "Check parking and public transport for the date, and allow extra time if the centre is busier than usual. The council's current information is more reliable for charges and restrictions than an old visitor listing.",
      ],
    },
  ],
  "history/history-of-retford": [
    {
      heading: "Researching the town beyond a short summary",
      paragraphs: [
        "Retford's history includes more than a sequence of dates: market activity, civic institutions, transport, religious life and the surrounding landscape all changed over time. A good local account asks how those things affected residents and neighbouring settlements, not only which building came first.",
        "Bassetlaw Museum and local archives can help you move from a broad overview to records, photographs and published research. When an online source makes a specific claim, look for the evidence it cites and distinguish contemporary records from later retellings.",
      ],
    },
    {
      heading: "Read the history in the streets",
      paragraphs: [
        "The market place and the streets leading from it are a useful way to observe the town's changing role. Compare building forms, former shopfronts and the routes towards the station and canal. These features can suggest questions, but they do not prove a building's date or original use without documentary evidence.",
        "If you publish or share local history, cite the source and be open about uncertainty. Family stories and familiar town legends may be valuable leads, but should not be presented as verified facts until checked.",
        "A useful research habit is to record the exact name used in a source, its date and where it is held. Street names and building uses can change, so a photograph caption or modern address may not match the wording in an older record. Keep uncertain identifications marked as provisional until another source supports them.",
      ],
    },
    {
      heading: "Build a reliable local-history timeline",
      paragraphs: [
        "Begin with a small number of dated events that have a source you can inspect, then add context from museum or archive material. For each entry, note who produced the source, when it was created and whether it is a contemporary record or a later interpretation. This makes gaps and disagreements visible instead of hiding them.",
        "Photographs, maps, building records and newspaper accounts can answer different questions. Compare them where possible, and be cautious when a modern summary repeats a claim without showing its evidence. A well-sourced short timeline is more useful than a long one built on uncertain dates.",
      ],
    },
  ],
  "history/retford-market-town": [
    {
      heading: "How a market town works",
      paragraphs: [
        "A market town serves more than its own streets: it brings together people from surrounding settlements to trade, access services and meet. Retford's market place is a reminder of that regional role, while the surrounding shops and civic buildings show how commerce and public life grew together.",
        "To understand a particular market's legal history or historic schedule, use archival and museum sources. A town's modern market arrangements are not necessarily the same as those in the past.",
      ],
    },
    {
      heading: "Trace the connections",
      paragraphs: [
        "Markets depend on routes. Roads, waterways and later railways affected how goods reached town and how people travelled between settlements. Retford's history is therefore connected to the wider Bassetlaw landscape rather than confined to the market square.",
        "A walk from the centre towards the station or canal can help you see these layers. Use a local history source to verify dates, and treat the present-day street pattern as a clue rather than a complete record of the past.",
      ],
    },
  ],
  "information/libraries": [
    {
      heading: "Check services before you visit",
      paragraphs: [
        "Library branches do not all offer the same facilities or staffed hours. Nottinghamshire County Council's library directory is the place to check the current branch address, opening times, holiday changes, events, computer access and any booking requirements.",
        "If you are going for a specific service—such as a local-history resource, a children's activity or computer access—confirm it is available at that branch on the day. Ask about accessibility and support if you need a particular arrangement.",
      ],
    },
  ],
  "information/useful-local-links": [
    {
      heading: "Start with the organisation that owns the information",
      paragraphs: [
        "Use Bassetlaw District Council for district services such as parking, parks and household waste; Nottinghamshire County Council for county services such as libraries and highways; the NHS for healthcare; and the transport operator for live service information. Responsibilities can overlap, so use the authority's service directory when you are unsure.",
        "For a time-sensitive question, open the direct service page rather than relying on a search snippet or an old listing. Check that the advice applies to Retford and to your address or circumstances.",
      ],
    },
  ],
  "explore/historic-buildings": [
    {
      heading: "From an interesting façade to a researched story",
      paragraphs: [
        "Choose a building visible from a public street and note its address, materials, roofline and how it relates to neighbouring properties. Then look for a listed-building record, archive photograph or museum reference that can confirm its date, architect or former use. Visual clues can suggest a period, but alterations over time make them an unreliable source on their own.",
        "If you cannot verify a detail, describe what you observed rather than presenting a guess as fact. This makes an architectural walk more rewarding and avoids repeating local myths as history.",
      ],
    },
  ],
  "explore/family-days-out": [
    {
      heading: "A flexible family plan",
      paragraphs: [
        "Choose one main activity and one nearby backup. King's Park can offer a mix of gardens and play facilities, while Bassetlaw Museum provides an indoor option when it is open. Check seasonal features, admission, toilets, access and any booking requirements before you promise a particular activity to children.",
        "Keep travel and walking time realistic, especially if using public transport. Pack for the weather and allow a break between stops rather than trying to fit the whole town into one day.",
      ],
    },
  ],
  "living/areas-of-retford": [
    {
      heading: "A street-level comparison checklist",
      paragraphs: [
        "For each address, map the routes you would actually use: school or childcare, work, groceries, a GP, a bus stop and a green space. Walk the route at the time you expect to travel, and note crossings, lighting, hills, pavement condition and places to park. Repeat the visit at a different time of day to get a fuller impression.",
        "Check planning applications and flood-risk information for the property itself. Broad descriptions of an area cannot tell you whether a specific house, commute or daily routine will suit your household.",
      ],
    },
  ],
  "living/cost-of-living": [
    {
      heading: "Create an address-specific monthly budget",
      paragraphs: [
        "Start with the rent or mortgage, then add council tax for the property's band, utilities, water, broadband, insurance, transport, food and regular care or childcare costs. Get current quotes where possible; an area-wide average can conceal a large difference between two households.",
        "Compare travel costs against housing savings. Include parking, fuel or rail fares, and consider the time and reliability of the commute as well as its price. Revisit the budget using the actual address before making a decision.",
      ],
    },
  ],
  "living/gp-surgeries": [
    {
      heading: "Finding a practice for a specific address",
      paragraphs: [
        "Use the NHS GP finder with the postcode of the property you are considering, then check a practice's own information about its area and registration status. Not every practice accepts every postcode or has capacity for new patients, and a nearby location does not guarantee registration.",
        "If moving, ask how to register, transfer records and manage repeat prescriptions. Keep enough time to arrange continuity of care before you run out of regular medication.",
      ],
    },
  ],
  "living/hospitals": [
    {
      heading: "Check the right hospital site for your appointment",
      paragraphs: [
        "Hospital services can be split across different sites, and the nearest emergency department may not provide the specialist care you need. Follow the address and instructions in your referral or appointment letter, and contact the provider if anything is unclear.",
        "Before travelling, check current parking, public transport, visiting arrangements and access information with the hospital trust. For urgent medical advice use NHS 111; for a life-threatening emergency call 999.",
      ],
    },
  ],
  "living/community-groups": [
    {
      heading: "Check that a group is active and a good fit",
      paragraphs: [
        "Use current community listings, libraries, local venues and voluntary-sector organisations to discover groups, then contact the organiser before attending. Confirm that sessions are still running, whether newcomers are welcome, and any fees, age ranges or booking requirements.",
        "Ask about the venue, accessibility, safeguarding and what to bring. For volunteering, clarify the role, time commitment, training and any checks required before you agree to take part.",
      ],
    },
  ],
  "living/retford-for-families": [
    {
      heading: "Test a normal week, not just a day out",
      paragraphs: [
        "Map a typical week for your household: school or nursery, work, groceries, healthcare, clubs and time outdoors. Try the journeys from the specific home you are considering at the times you would travel, and check whether the return trip still works.",
        "Confirm admissions, childcare places, GP registration and transport availability directly with the responsible organisations. A family-friendly description cannot guarantee a place, a suitable service or an easy commute for a particular household.",
      ],
    },
  ],
  "visit/best-time-to-visit": [
    {
      heading: "Let the activity decide the date",
      paragraphs: [
        "For the market, check the current council schedule and local notices before booking travel. For Bassetlaw Museum, confirm the opening day and current exhibition; the museum's published hours can differ during term time and school holidays. For the canal or park, think about daylight, rainfall and seasonal facilities.",
        "A weekday may suit visitors seeking a quieter walk, but some independent businesses may have shorter hours. A busier event day can add atmosphere while also affecting parking and crowds. Check the details for your chosen date instead of assuming a typical week applies.",
      ],
    },
  ],
  "town-guide/pubs-and-bars": [
    {
      heading: "Plan the evening as well as the venue",
      paragraphs: [
        "Check the venue's current opening hours, food service, events, booking rules and age policy before going. If a particular performance or meal is the reason for your visit, confirm it directly and ask about access, seating and group arrangements.",
        "Look up your journey home before you head out. Evening and Sunday bus or train services may be less frequent, and parking restrictions still apply. Make a safe return plan and drink responsibly.",
      ],
    },
  ],
  "town-guide/takeaways": [
    {
      heading: "Check the order details directly",
      paragraphs: [
        "Confirm the current menu, prices, opening time, delivery area, minimum order, collection estimate and payment options with the business. Third-party menus and delivery listings can lag behind changes made by the restaurant.",
        "If you have an allergy or dietary requirement, contact the provider and ask about ingredients and cross-contact. Keep your order confirmation until the food arrives, and contact the business promptly if something is wrong.",
      ],
    },
  ],
  "town-guide/chinese-takeaways": [
    {
      heading: "Choosing and ordering safely",
      paragraphs: [
        "Check a current business listing, then confirm the address and opening hours with the restaurant itself. Ask whether it offers collection or delivery to your postcode and verify prices, service charges and estimated times before placing an order.",
        "For allergies or dietary requirements, speak to staff directly about ingredients and preparation. A dish name or menu label is not enough to establish that it is safe for a particular person.",
      ],
    },
  ],
  "town-guide/local-services": [
    {
      heading: "How to assess a local provider",
      paragraphs: [
        "For a service or repair, ask for a clear written quote, scope of work, timing, payment schedule and cancellation terms. Check qualifications, insurance or registration where the work is regulated or safety-critical, and use official registers when available.",
        "Be cautious with unsolicited visits or pressure to pay immediately. Compare providers using recent, specific information and keep copies of agreements and receipts. For public services, contact the responsible council or authority through its official website.",
      ],
    },
  ],
  "history/retford-town-hall": [
    {
      heading: "Researching a civic building",
      paragraphs: [
        "To understand the Town Hall's architectural and civic history, look for a listed-building record, local archive material, historic maps and museum research. These sources can help establish dates, changes of use and the building's relationship to the market place.",
        "Do not assume the building is open to visitors because it is a public landmark. Check the current venue or council information for events, access and opening arrangements, and enjoy the exterior from public space if access is restricted.",
      ],
    },
  ],
  "history/the-mayflower-pilgrims": [
    {
      heading: "How to test a claimed local connection",
      paragraphs: [
        "Start by identifying the person or family, the date and the precise claim. Look for parish registers, wills, contemporary documents and specialist historical research that support the connection. A repeated family story can be a valuable lead, but repetition alone does not establish a historical fact.",
        "Ask a local museum or archive about relevant records, and keep track of the source behind each part of the story. Be clear about what is documented, what is inferred and what remains uncertain.",
      ],
    },
  ],
  "history/retford-railway": [
    {
      heading: "Research the station and the wider network",
      paragraphs: [
        "Railway history can be traced through maps, timetables, company records, photographs and local newspaper accounts. Compare sources from different dates to see how routes and station facilities changed, and check a museum or archive reference before repeating a specific date.",
        "For today's travel, use National Rail's Retford station page rather than a historical account. Current platform, access and service information is operational and may change independently of the station's history.",
      ],
    },
  ],
  "history/chesterfield-canal-history": [
    {
      heading: "Restoration and the canal today",
      paragraphs: [
        "The canal is not just a historic artefact: the Chesterfield Canal Trust works on restoration, maintenance, volunteering and visitor information. Its current site describes restored lengths, surviving structures and ongoing restoration ambitions; check the Trust's latest updates before relying on any progress target or project status.",
        "When exploring the history, distinguish the original working canal, later periods of decline and modern restoration. Use the Trust's archive and local museum sources for dates and specific claims about individual bridges, locks or sections.",
      ],
    },
  ],
  "history/historic-streets": [
    {
      heading: "Turn a street walk into local research",
      paragraphs: [
        "Pick a short route around the market place and note street names, building shapes and changes in use. Compare what you see with old maps or photographs from a local collection. This can reveal how a street has changed, but a building's present appearance alone cannot confirm its age.",
        "If you share a discovery, record the source and date. Historic England records, museum publications and local archives are more reliable for building history than an unsourced caption or social-media post.",
      ],
    },
  ],
  "history/old-photographs-of-retford": [
    {
      heading: "Identify, date and cite an image",
      paragraphs: [
        "Record the archive or collection, catalogue reference, photographer if known, and any date range supplied by the cataloguer. Compare visible street features with historic maps and other photographs; captions can be wrong or incomplete, so mark uncertain identifications clearly.",
        "Check copyright and reuse conditions before publishing a scan. An old photograph is not automatically public domain, and archives may require a credit line, licence or permission for online use.",
      ],
    },
  ],
  "history/retford-timeline": [
    {
      heading: "Keep a source beside every date",
      paragraphs: [
        "For each timeline entry, note the source, the date it was created and whether it is a contemporary record or a later account. Mark approximate dates as approximate and note disagreements rather than choosing a precise year without evidence.",
        "A useful timeline can include everyday changes as well as landmark events: transport, market activity, civic institutions, buildings and community life. Consult Bassetlaw Museum and local archives to expand the story with material that can be checked.",
      ],
    },
  ],
  "history/heritage-trail": [
    {
      heading: "A self-guided walk with reliable context",
      paragraphs: [
        "Start at the market place and follow public streets past the buildings that interest you. Use a current town map, allow time for crossings and check whether any destination is open before planning to enter. Many historic buildings are in private use and should be viewed from public space.",
        "For each stop, find a museum, archive or listed-building source that explains its history. A short trail with a few well-researched stops is more satisfying than a long list of unverified dates.",
      ],
    },
  ],
  "information/contact-numbers": [
    {
      heading: "Avoid relying on a copied phone list",
      paragraphs: [
        "Use the official website of the organisation you need to find its current phone number, opening hours and the right team. Numbers copied into directories can become outdated, and a general switchboard may not handle specialist services.",
        "For emergencies call 999. For urgent medical help that is not life-threatening, use NHS 111. Do not send sensitive personal or payment information to a number unless you have verified it belongs to the service.",
      ],
    },
  ],
  "information/emergency-services": [
    {
      heading: "What information to give the operator",
      paragraphs: [
        "When you call 999, state the service you need, give the clearest location you can and describe what is happening. Follow the operator's instructions, answer questions as directly as possible and call back if the situation changes.",
        "For an urgent but non-life-threatening medical issue, NHS 111 can help direct you to the appropriate service. For non-emergency council or police matters, use the relevant organisation's official contact route so emergency lines remain available.",
      ],
    },
  ],
  "information/council-services": [
    {
      heading: "Report the issue to the right team",
      paragraphs: [
        "Use the service directory on the relevant council website to confirm responsibility before submitting a report. Include the exact street or location, the date, a concise description and any reference number from an earlier contact. Photographs can help where the form permits them and it is safe to take them.",
        "Keep confirmation of your report and check the published response or escalation process. If there is immediate danger, use emergency channels rather than waiting for a routine service request.",
      ],
    },
  ],
  "information/transport-links": [
    {
      heading: "Check the whole route in both directions",
      paragraphs: [
        "Compare the journey from your starting point to the actual destination, including walking connections, transfers, service days and the return trip. A route may appear in a planner even when it runs only at certain times or requires a long wait between services.",
        "Use National Rail for current trains and the bus operator for its timetable and disruption notices. Save a backup route if you have a timed appointment or are travelling beyond the centre.",
      ],
    },
  ],
  "information/parking-information": [
    {
      heading: "Read signs at the space you use",
      paragraphs: [
        "Council webpages help you compare car parks, but the signs and markings on site set the current rules for the space. Check the tariff, maximum stay, payment method and any event-day restrictions before leaving the vehicle.",
        "If you need an accessible bay or a particular route to the centre, confirm the location and terms in advance. Keep your parking receipt or payment confirmation until you have left the car park.",
      ],
    },
  ],
  "information/defibrillator-locations": [
    {
      heading: "Do not delay an emergency call",
      paragraphs: [
        "For a suspected cardiac arrest, call 999, start CPR if you can and follow the call handler's instructions. They can direct you to a registered defibrillator and explain how to access it. Do not leave the person alone to search an unofficial online map.",
        "The Circuit is the UK's national defibrillator network. Device access and availability can still depend on location, opening hours and maintenance, so follow the emergency operator's live guidance.",
      ],
    },
  ],
  "information/community-centres": [
    {
      heading: "Before booking or attending",
      paragraphs: [
        "Confirm the current venue address, organiser, session date, entry fee and booking requirements. Ask about room capacity, equipment, step-free access, toilets and cancellation arrangements if you are hiring a space or attending with a group.",
        "Community venues may be open only during a booked activity. Do not assume a building is a drop-in service because it appears in a local directory; check directly with the group or venue manager.",
      ],
    },
  ],
  "information/local-weather": [
    {
      heading: "Weather and the route you choose",
      paragraphs: [
        "Check a current forecast for Retford and the wider area before an outdoor visit, then consider how rain, wind, temperature and daylight affect your specific route. A towpath or field path can become muddy after rain even when town-centre pavements are manageable.",
        "Follow official weather warnings, avoid floodwater and postpone a route if conditions are unsafe. Keep an indoor alternative and check with a venue about any weather-related closure.",
      ],
    },
  ],
};

export function getGuideSections(guide: Guide): GuideSection[] {
  return [
    ...guide.sections,
    ...(guideEnrichment[`${guide.section}/${guide.slug}`] ?? []),
  ];
}
