import type { Guide } from "../types";

export const livingGuides: Guide[] = [
  {
    section: "living",
    slug: "living-in-retford",
    title: "Living in Retford: an honest guide",
    description: "What it's really like to live in Retford: transport, commuting, shops, schools, healthcare, flooding and the pros and cons.",
    intro:
      "I've lived in Retford long enough to have opinions about it, so here's an honest overview for anyone weighing up a move. In short, it's a friendly, manageable market town of around 24,000 people with a mainline railway station that punches well above its weight. It isn't a lively city, and it doesn't pretend to be.",
    photo: "brackenLane",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Where Retford is",
        paragraphs: [
          "Retford is in the Bassetlaw district of north Nottinghamshire, on the River Idle and the Chesterfield Canal. Sheffield is about 26 miles to the west, Lincoln 23 miles east and Nottingham 31 miles south. The A1 runs just west of the town, the A57 links Worksop and Lincoln, the A620 heads to Gainsborough and the A638 runs north to Bawtry and Doncaster. The postcode area is DN22 and the phone code is 01777.",
        ],
      },
      {
        heading: "The big draw: the railway",
        paragraphs: [
          "Retford station is on the East Coast Main Line, with direct LNER trains to London King's Cross taking roughly an hour and a half, and north to Doncaster, York and beyond. Separate low-level platforms serve Northern's Sheffield–Lincoln line, with Sheffield about 35 minutes away. Plenty of residents commute to London a couple of days a week, which would be unthinkable from most towns this size.",
          "If you're planning to commute, price up a season ticket or flexi ticket on the National Rail site before you commit, and check the first and last trains for your pattern of travel.",
        ],
        photo: "stationHighLevel",
      },
      {
        heading: "Day-to-day amenities",
        list: [
          "Supermarkets: Morrisons (Idle Valley Road), Asda (Wharf Road), Aldi (Carolgate) and Lidl (London Road), plus a Morrisons Daily on Moorgate.",
          "A traditional market on Thursdays and Saturdays, and a monthly farmers' market.",
          "A high street (Carolgate) with Boots, Holland & Barrett, TG Jones, Superdrug and a good number of independents.",
          "Retford Leisure Centre with a 25m pool and gym.",
          "A library on Churchgate, a free museum, two theatres and plenty of pubs.",
          "GP practices and outpatient services at Retford Hospital on North Road. The nearest A&E is at Bassetlaw Hospital, Worksop.",
        ],
        paragraphs: [
          "For bigger shopping trips most people head to Sheffield's Meadowhall, Doncaster or Lincoln, all within about 40 minutes.",
        ],
      },
      {
        heading: "Pros",
        list: [
          "Fast rail links to London, York, Sheffield and Lincoln.",
          "A compact, walkable centre with a real market and plenty of independent businesses.",
          "Lots of green space: King's Park, the canal, the river and Idle Valley on the doorstep.",
          "Countryside, Sherwood Forest and Clumber Park within a short drive.",
          "House prices generally well below the national average and far below London commuter belt levels.",
        ],
      },
      {
        heading: "Cons",
        list: [
          "Limited evening and Sunday bus services, especially to villages.",
          "No A&E in town; the nearest is about 20 minutes' drive away in Worksop.",
          "No cinema, and a fairly quiet night-time economy outside the pubs.",
          "Some low-lying areas near the River Idle are at real risk of flooding (see below).",
        ],
      },
      {
        heading: "Flood risk: check before you buy",
        paragraphs: [
          "This is the thing I'd most want a newcomer to know. Retford sits in a shallow river valley, and the Idle has flooded repeatedly: in June 2007, November 2019, March 2020, January 2021 and October 2023, when Storm Babet led to around 200 homes being evacuated. Many streets are never affected, but some low-lying areas near the river are.",
          "Before buying or renting, check the address on the government's long-term flood risk service, ask the seller or landlord directly about flood history, and get an insurance quote early. Our weather and flooding guide has more detail.",
        ],
      },
      {
        heading: "Council tax and local government",
        paragraphs: [
          "Retford is served by Bassetlaw District Council (bins, planning, parking, housing, council tax collection) and Nottinghamshire County Council (schools, roads, libraries, social care). There's no town council. The Charter Trustees keep the civic traditions and appoint a mayor. Look up the council tax band for any property on the government's Valuation Office Agency service.",
        ],
      },
    ],
    faqs: [
      { q: "Is Retford a nice place to live?", a: "Most residents would say yes: it's friendly, green and well connected by rail, with a lively market and a walkable centre. It's quiet in the evenings and lacks some big-town amenities such as a cinema or A&E." },
      { q: "How long is the train from Retford to London?", a: "Direct LNER trains to London King's Cross typically take around 1 hour 30 to 1 hour 40 minutes." },
      { q: "What council is Retford in?", a: "Bassetlaw District Council, within Nottinghamshire County Council. Its MP represents the Bassetlaw constituency." },
    ],
    sources: [
      { label: "National Rail: Retford station", url: "https://www.nationalrail.co.uk/stations/retford/" },
      { label: "GOV.UK: check long-term flood risk", url: "https://www.gov.uk/check-long-term-flood-risk" },
      { label: "GOV.UK: check your council tax band", url: "https://www.gov.uk/council-tax-bands" },
    ],
  },
  {
    section: "living",
    slug: "areas-of-retford",
    title: "Areas of Retford: a neighbourhood guide",
    description: "A guide to Retford's neighbourhoods and nearby villages, including the town centre, West Retford, Ordsall, Moorgate, Hallcroft and Thrumpton.",
    intro:
      "Retford is small enough that nowhere is far from the Market Square, but its neighbourhoods do have different characters. This is a resident's sketch of each, not an estate agent's pitch. Always visit at different times of day and check the specific street, including its flood risk, before deciding.",
    photo: "moorgate",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Town centre",
        paragraphs: [
          "Georgian and Victorian terraces, flats above shops and converted townhouses around the Square, Grove Street, Churchgate, Chapelgate and Bridgegate. You're within a few minutes' walk of the market, shops, pubs, the museum and King's Park, and about 15 minutes from the station. On-street parking is limited and some properties have none. Expect a bit of pub noise on weekend nights on the busier streets.",
        ],
        photo: "churchgate",
      },
      {
        heading: "West Retford",
        paragraphs: [
          "The area west of the River Idle, centred on St Michael's Church and its striking spire. It includes some of the town's handsomest older houses along North Road and Hospital Road, the Trinity Hospital almshouses, the West Retford Hotel and the western side of King's Park. It's handy for the station and for the A1, and has a mix of period homes and newer developments.",
        ],
      },
      {
        heading: "Ordsall",
        paragraphs: [
          "Once a separate village, now Retford's south-western suburb, divided from the centre by the River Idle and the East Coast Main Line. The old village core around All Hallows' Church still has a village feel, with the Gate Inn nearby, while the surrounding estates are mostly post-war and modern family housing. Ordsall has its own primary school, and Retford Golf Club is on its edge. Since September 2025, Stagecoach's 47 and 47A buses have run up to every 30 minutes into town, with an hourly evening service.",
        ],
        photo: "ordsallChurch",
      },
      {
        heading: "Moorgate",
        paragraphs: [
          "Moorgate runs north-east out of the town centre, and the surrounding area mixes Victorian terraces, inter-war semis and newer estates. It's walkable to the centre and has a few local amenities along the main road, including the Black Boy and Brick and Tile pubs, a Morrisons Daily and takeaways.",
        ],
      },
      {
        heading: "Hallcroft and the north of town",
        paragraphs: [
          "Hallcroft, to the north, is largely residential, with Hallcroft Infant and Nursery School and Carr Hill Primary nearby. It's well placed for the Morrisons on Idle Valley Road, Retford Hospital and the GP practices on North Road, and Idle Valley Nature Reserve. The 47 and 47A town buses connect it to the bus station.",
        ],
      },
      {
        heading: "Thrumpton and the south-east",
        paragraphs: [
          "Thrumpton, south of the centre near the railway, is a mix of older terraces and modern estates. It's handy for the station and the shops on London Road, and is home to the Old Station House, a surviving part of Retford's first railway station.",
        ],
      },
      {
        heading: "Villages within easy reach",
        list: [
          "Clarborough and Welham: east of town on the A620, on the canal, with a village feel but only a few minutes' drive to Retford.",
          "Babworth and Ranby: west, towards the A1, with access to Clumber Park and Sherwood. Ranby has its own primary school.",
          "Sutton cum Lound and Lound: north, near Idle Valley Nature Reserve.",
          "Ranskill and Barnby Moor: north along the A638, with Ye Olde Bell hotel at Barnby Moor.",
          "Eaton, Gamston and Elkesley: south, towards the A1 and Tuxford.",
        ],
        paragraphs: [
          "Village life is quieter and more rural, but bus services are thin. If you'll rely on public transport, check the actual timetable for your journey times, including Sundays.",
        ],
      },
      {
        heading: "Before you choose a street",
        list: [
          "Check flood risk for the exact address on GOV.UK and ask about past flooding.",
          "Walk to the nearest shop, bus stop and school at the times you'd actually travel.",
          "Look up broadband speeds and mobile coverage for the postcode.",
          "Check the council tax band and any planning applications nearby on Bassetlaw's planning portal.",
          "Remember that school places depend on admissions criteria, not just distance.",
        ],
      },
    ],
    sources: [
      { label: "GOV.UK: check long-term flood risk", url: "https://www.gov.uk/check-long-term-flood-risk" },
      { label: "Bassetlaw District Council: planning", url: "https://www.bassetlaw.gov.uk/planning-and-building/" },
      { label: "Stagecoach: Retford town bus improvements", url: "https://www.stagecoachbus.com/news/east-midlands/2025/august/stagecoach-east-midlands-announces-improvements-to-retford-town-bus-services" },
    ],
  },
  {
    section: "living",
    slug: "schools-and-education",
    title: "Schools and education in Retford",
    description: "A guide to Retford's primary and secondary schools, sixth forms, nearby colleges and how admissions work in Nottinghamshire.",
    intro:
      "Retford has two secondary academies, a handful of primary schools in the town itself and many more in the surrounding villages. This guide lists the main schools and explains how admissions work. Always read each school's latest Ofsted report and visit before deciding.",
    photo: "elizabethanAcademy",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Secondary schools",
        places: [
          { name: "The Elizabethan Academy", detail: "One of Retford's two secondary schools, with a sixth form. Retford's grammar-school tradition goes back to a foundation of 1552, in the reign of Edward VI." },
          { name: "Retford Oaks Academy", detail: "A mixed secondary school and sixth form in the Bassetlaw district. Some school buses, including the 95, serve it from the bus station and surrounding villages." },
        ],
        paragraphs: [
          "Students from Retford's villages also attend schools in Tuxford, Worksop and Gainsborough, depending on where they live and their preferences.",
        ],
      },
      {
        heading: "Primary schools in the town",
        places: [
          { name: "Bracken Lane Primary Academy", detail: "An academy primary school, rated Good at its most recent inspection." },
          { name: "Carr Hill Primary and Nursery School", detail: "A community primary with a nursery. The C3 school bus serves it." },
          { name: "Hallcroft Infant and Nursery School", detail: "An infant school (ages 3 to 7) in the north of town." },
          { name: "Ordsall Primary School", detail: "A community primary serving the Ordsall area." },
          { name: "St Joseph's Catholic Primary School", address: "Babworth Road", detail: "A Catholic voluntary academy." },
          { name: "St Swithun's Church of England Primary Academy", detail: "A Church of England academy linked to the parish church." },
        ],
        paragraphs: [
          "Villages around Retford have their own primaries, including Clarborough, Sutton-cum-Lound, Ranskill, Ranby, Elkesley, Gamston, North Wheatley, Sturton, Rampton and North Leverton.",
        ],
      },
      {
        heading: "Independent schools",
        paragraphs: [
          "Ranby House, a few miles west of Retford near the A1, is an independent preparatory school. Other independent options in the wider area include schools in Worksop.",
        ],
      },
      {
        heading: "College and adult learning",
        paragraphs: [
          "Both secondary academies have sixth forms. For vocational courses, apprenticeships and adult education, the nearest further-education college is North Notts College in Worksop. Inspire, the charity that runs Nottinghamshire's libraries, also offers adult learning courses across the county.",
        ],
      },
      {
        heading: "How admissions work",
        list: [
          "Nottinghamshire County Council coordinates applications for all state schools, including academies.",
          "Apply for a secondary place by 31 October in the year before your child starts Year 7.",
          "Apply for a reception place by 15 January in the year your child starts school.",
          "Each school has published oversubscription criteria. Living close by does not guarantee a place, so read the criteria and the council's admissions booklet for the year you're applying.",
          "If you're moving to Retford mid-year, contact the council's admissions team about an in-year transfer.",
          "School transport eligibility depends on distance and other criteria. Check with the county council rather than assuming a bus will be provided.",
        ],
      },
    ],
    sources: [
      { label: "Nottinghamshire County Council: school admissions", url: "https://www.nottinghamshire.gov.uk/education/school-admissions" },
      { label: "Ofsted reports", url: "https://reports.ofsted.gov.uk/" },
      { label: "GOV.UK: find and compare schools", url: "https://www.compare-school-performance.service.gov.uk/" },
    ],
  },
  {
    section: "living",
    slug: "healthcare",
    title: "Healthcare in Retford: GPs, hospitals and urgent care",
    description: "Retford GP surgeries, Retford Hospital, the nearest A&E at Bassetlaw Hospital, pharmacies, NHS 111 and how to register as a new resident.",
    intro:
      "Healthcare in Retford is split between the town and neighbouring Worksop and Doncaster. Here's what's where, so you know before you need it. This is general information, not medical advice: in an emergency call 999, and for urgent advice use NHS 111.",
    photo: "queenStreet",
    updated: "2026-12-08",
    sections: [
      {
        heading: "GP surgeries",
        places: [
          { name: "Kingfisher Family Practice", address: "Retford Primary Care Centre, North Road, DN22 7XF", detail: "A large practice that CQC rated Good. Tel: 01777 702381." },
          { name: "Crown House Surgery", address: "Retford Primary Care Centre, North Road, DN22 7XF", detail: "Shares the Primary Care Centre building with Kingfisher." },
          { name: "Riverside Health Partnership", address: "Riverside Health Centre, Riverside Walk, DN22 6FB", detail: "A town-centre practice near the River Idle." },
          { name: "Tall Trees Surgery", address: "North Road, DN22 7XF", detail: "Based on the Retford Hospital site." },
        ],
        paragraphs: [
          "Some surrounding villages have their own surgeries. Catchment areas and whether a practice is taking new patients change over time, so use the NHS \"Find a GP\" service with your postcode, then register online or at the practice. You don't need proof of address or ID to register with a GP in England.",
        ],
      },
      {
        heading: "Retford Hospital",
        paragraphs: [
          "Retford Hospital on North Road (DN22 7XF) is run by Doncaster and Bassetlaw Teaching Hospitals NHS Foundation Trust. It's a community hospital providing outpatient clinics, physiotherapy, medical imaging and intermediate care. It does not have an A&E or minor injuries unit, so don't go there in an emergency.",
        ],
      },
      {
        heading: "A&E and minor injuries",
        places: [
          { name: "Bassetlaw Hospital emergency department", address: "Kilton Hill, Blyth Road, Worksop, S81 0BD", detail: "The nearest A&E, about 20 minutes' drive west. Open 24 hours for all ages. A rebuilt emergency village includes the ED, a children's assessment unit and a minor injuries and same-day emergency care area. Tel: 01909 500990." },
          { name: "Doncaster Royal Infirmary", address: "Armthorpe Road, Doncaster", detail: "A major hospital run by the same trust, about 30 minutes north. Some specialist and emergency services, such as certain stroke and major-trauma cases, are centralised here or at other regional centres, and ambulance crews will take you to the right place." },
        ],
        tip: "For cuts, sprains and minor burns, the minor injuries service at Bassetlaw Hospital is staffed by emergency nurse practitioners, typically from 9am to 9pm. If you're not sure where to go, NHS 111 can book you in.",
      },
      {
        heading: "Pharmacies",
        paragraphs: [
          "There are several pharmacies in town, including Boots on Carolgate and pharmacies near the GP practices on North Road. Pharmacies can now treat some common conditions, such as sinusitis, sore throat, earache, infected insect bites, impetigo, shingles and uncomplicated urinary infections in women, without a GP appointment under the NHS Pharmacy First scheme. Use the NHS service finder for opening hours, including late and Sunday openings.",
        ],
      },
      {
        heading: "Dentists",
        paragraphs: [
          "As in much of the country, finding an NHS dentist taking new adult patients can be difficult. Use the NHS \"Find a dentist\" tool, which shows whether each practice is accepting new NHS patients, and call around. For urgent dental pain out of hours, call NHS 111.",
        ],
      },
      {
        heading: "Which service to use",
        list: [
          "Life-threatening emergency (chest pain, stroke symptoms, serious bleeding, severe breathing difficulty): call 999.",
          "Urgent but not life-threatening, or you're not sure: NHS 111 by phone or online.",
          "Minor illness: your pharmacy first.",
          "Ongoing or routine care: your GP practice.",
          "Mental health crisis: NHS 111 and choose the mental health option.",
        ],
      },
    ],
    sources: [
      { label: "NHS: find a GP", url: "https://www.nhs.uk/service-search/find-a-gp" },
      { label: "Doncaster and Bassetlaw Teaching Hospitals: Retford Hospital", url: "https://dbth.nhs.uk/retford-hospital" },
      { label: "NHS: Bassetlaw Hospital A&E", url: "https://www.nhs.uk/services/hospital/bassetlaw-hospital/RP5BA/departments/SRV0001/accident-and-emergency-aande" },
      { label: "NHS 111 online", url: "https://111.nhs.uk/" },
    ],
  },
  {
    section: "living",
    slug: "recycling-and-bin-collections",
    title: "Bins and recycling in Retford",
    description: "Retford bin colours explained (green, blue, brown and the new black glass bin), garden waste charges, collection days and the Hallcroft Road recycling centre.",
    intro:
      "Bassetlaw District Council runs household waste collections in Retford, and since 2026 there are up to four bins to keep track of. Here's what each colour is for, how often it's emptied and where to take everything else.",
    photo: "brackenLane",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The four bins",
        places: [
          { name: "Green bin: household waste", detail: "General rubbish that can't be recycled. Collected every two weeks. This is the only bin that takes plastic bags." },
          { name: "Blue bin: recycling", detail: "Mixed dry recycling such as paper, cardboard, cans, and plastic bottles, tubs and trays. Put items in loose, clean and dry, never in bags. Collected every two weeks, alternating with the green bin." },
          { name: "Black bin: glass", detail: "New from April 2026. A 180-litre bin for clean glass bottles and jars of any colour (wine and beer bottles, sauce and jam jars, perfume and medicine bottles). No Pyrex, drinking glasses, mirrors, light bulbs or vases. Remove lids; labels can stay on. Collected every six weeks, free." },
          { name: "Brown bin: garden waste (subscription)", detail: "Grass, hedge trimmings, leaves and plant waste. It's an optional paid service, £45 a year for 2026, collected every two weeks from the start of March to the end of November. From 2026 there's no licence sticker; the crews' in-cab technology identifies subscribers." },
        ],
      },
      {
        heading: "Finding your collection day",
        paragraphs: [
          "Collection days vary by street, so use the postcode lookup on Bassetlaw District Council's website. Put bins out by 6am on collection day, with the lid closed and nothing left beside the bin. Bank holidays and Christmas move collection dates. Over Christmas 2026 collections change from 24 December and return to normal on Monday 18 January 2027.",
        ],
      },
      {
        heading: "Retford Recycling Centre (the tip)",
        paragraphs: [
          "Nottinghamshire County Council runs the household waste recycling centre on Hallcroft Road, Retford. It takes a much wider range of materials than the kerbside bins, including electricals, batteries, metal, wood, garden waste, textiles and some DIY waste. Opening hours vary by season: in recent years it has opened 8am to 8pm from April to September, with shorter hours in autumn and winter. Check the county council's site for today's hours and any booking or vehicle rules.",
        ],
      },
      {
        heading: "Bulky items",
        paragraphs: [
          "For sofas, fridges, mattresses and other large items, Bassetlaw runs a paid bulky waste collection that you book online. Charity shops and furniture reuse schemes will often collect good-quality furniture for free.",
        ],
      },
      {
        heading: "Missed bins, new bins and assisted collections",
        list: [
          "Report a missed collection through the council's website within the stated time window.",
          "New residents and new-build homes can request bins online. Bins stay with the property when you move.",
          "If no one in the household can manage the bins, you can apply for an assisted collection, which now includes the glass bin.",
        ],
      },
    ],
    faqs: [
      { q: "What colour bin is collected this week in Retford?", a: "It depends on your street. Use Bassetlaw District Council's online collection-day lookup with your postcode." },
      { q: "Can glass go in the blue bin in Bassetlaw?", a: "No. Glass bottles and jars go in the black glass bin, introduced from April 2026, or to a bottle bank or the recycling centre." },
      { q: "How much is the brown garden waste bin?", a: "£45 for the 2026 season, which runs from March to November." },
    ],
    sources: [
      { label: "Bassetlaw District Council: bins, recycling and waste", url: "https://www.bassetlaw.gov.uk/bins-recycling-and-waste" },
      { label: "Bassetlaw District Council: glass collections", url: "https://www.bassetlaw.gov.uk/bins-recycling-and-waste/bins-for-recycling-and-waste/black-bin-for-glass/" },
      { label: "Bassetlaw District Council: brown garden waste bin", url: "https://www.bassetlaw.gov.uk/bins-recycling-and-waste/bins-for-recycling-and-waste/brown-garden-waste-bin" },
      { label: "Nottinghamshire County Council: Retford recycling centre", url: "https://www.nottinghamshire.gov.uk/waste-and-recycling/recycling-centres/details/retford/" },
    ],
  },
  {
    section: "living",
    slug: "community-groups",
    title: "Community groups, volunteering and clubs in Retford",
    description: "How to get involved in Retford: civic and heritage societies, theatre groups, conservation volunteering, sports clubs and community venues.",
    intro:
      "The quickest way to feel at home in a new town is to join something. Retford has a strong tradition of volunteering, from saving a 1920s theatre to restoring a canal. Here are some established groups and where to look for more.",
    photo: "townWharf",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Heritage and civic groups",
        places: [
          { name: "Retford Civic Society", detail: "A registered charity that campaigns for the town's built heritage and organised the 2006 restoration of the Sebastopol Cannon. Runs talks and responds to planning issues." },
          { name: "East Retford Charter Trustees", detail: "Keep Retford's civic traditions, including the mayoralty and Charter Day on the May Day bank holiday. Their website is a good source on the Town Hall's history." },
          { name: "Bassetlaw Museum", detail: "Welcomes volunteers to help with collections, exhibitions and front-of-house." },
        ],
      },
      {
        heading: "Arts and theatre",
        places: [
          { name: "Retford Little Theatre", address: "Wharf Road, DN22 6EN", detail: "Amateur theatre company with its own venue. It needs actors, set builders, lighting and sound technicians and front-of-house volunteers." },
          { name: "Retford Theatre Trust (the Majestic)", address: "Coronation Street, DN22 6DX", detail: "The charity that saved and runs the Majestic Theatre relies heavily on volunteers." },
        ],
      },
      {
        heading: "Outdoors and conservation",
        places: [
          { name: "Chesterfield Canal Trust", detail: "Volunteers help with restoration work parties, boat trips and events along the canal." },
          { name: "Nottinghamshire Wildlife Trust at Idle Valley", detail: "Volunteering on the reserve, in the visitor centre and on surveys." },
          { name: "King's Park Volunteer Squad", detail: "Meets monthly to help maintain the gardens in King's Park. New members are welcome; contact Bassetlaw District Council's parks team." },
        ],
      },
      {
        heading: "Service clubs and support",
        places: [
          { name: "Rotary Club of Retford", detail: "Long-established service club whose Percy Laws Memorial Fund helped build Bassetlaw Museum's art gallery." },
          { name: "Bassetlaw Disability Association", address: "40 Chapelgate", detail: "A local organisation offering support and social activities." },
          { name: "Bassetlaw Community and Voluntary Service", detail: "The district's umbrella body for charities. It's the best place to search for current volunteering opportunities across Bassetlaw." },
        ],
      },
      {
        heading: "Sports clubs",
        paragraphs: [
          "Retford has long-established clubs for football, cricket, rugby, tennis, swimming and golf. See our sport and leisure guide for the details.",
        ],
      },
      {
        heading: "Where to find what's on",
        list: [
          "Retford Library on Churchgate has noticeboards and runs its own groups.",
          "Churches, including St Swithun's, the Grove Street Methodist Church and the Bridge Church on Bridgegate, host community groups, cafés and toddler sessions.",
          "Bassetlaw District Council's events diary.",
          "Local Facebook groups for Retford, which are busy and useful, though not official.",
        ],
      },
    ],
    sources: [
      { label: "Retford Little Theatre", url: "https://www.rlt.org.uk/" },
      { label: "Chesterfield Canal Trust", url: "https://chesterfield-canal-trust.org.uk/" },
      { label: "East Retford Charter Trustees", url: "https://eastretfordchartertrustees.co.uk/" },
    ],
  },
  {
    section: "living",
    slug: "sport-and-leisure",
    title: "Sport and leisure in Retford",
    description: "Retford Leisure Centre, swimming, football, cricket, rugby, tennis and golf clubs, and outdoor exercise in and around Retford.",
    intro:
      "Whether you want a lane swim before work, a Saturday afternoon on the terraces or a round of golf, Retford has it covered. Here's a rundown of the town's sports facilities and clubs.",
    photo: "cannonPark",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Retford Leisure Centre",
        paragraphs: [
          "Retford Leisure Centre is on Old Hall Drive (DN22 7EA, tel. 01777 706500). It has a six-lane, 25m main pool and a learner pool with three graduated depths, which makes it good for families and swimming lessons. There's also a gym, fitness classes and a sports hall. Public swim times are squeezed around lessons and club sessions, so check the current pool timetable before you go.",
        ],
      },
      {
        heading: "Clubs",
        places: [
          { name: "Retford United FC", address: "Cannon Park, Leverton Road, DN22 0DR", detail: "Founded in 1987, the town's senior non-league club. It's a cheap and friendly Saturday afternoon out." },
          { name: "Retford FC", detail: "Formed in 2015, with a junior section based off Ordsall Road." },
          { name: "Retford Town Cricket and Sports Club", detail: "One of the oldest clubs in the area, founded in 1850, with senior and junior teams." },
          { name: "East Retford RUFC", detail: "The town's rugby union club, with senior and junior teams." },
          { name: "Retford Swimming Club", detail: "Established in 1896 and based at the leisure centre, for competitive and development swimmers." },
          { name: "Retford Lawn Tennis Club", address: "Hospital Road, DN22 7BD", detail: "A members' club with coaching." },
          { name: "Retford Golf Club", address: "Ordsall", detail: "A private members' course on the edge of town. Check the club's website for visitor green fees and society bookings." },
        ],
      },
      {
        heading: "Free and informal exercise",
        list: [
          "Two tennis courts in King's Park are free for informal use in summer.",
          "King's Park also has a skate park and a multi-use games area.",
          "The canal towpath is flat and traffic-free, which makes it ideal for running and gentle cycling. Be considerate of walkers.",
          "Idle Valley Nature Reserve has four waymarked walking routes.",
          "Clumber Park, 15 minutes away, has miles of traffic-free cycle routes and cycle hire.",
        ],
      },
    ],
    sources: [
      { label: "Bassetlaw District Council: Retford Leisure Centre", url: "https://www.bassetlaw.gov.uk/sport-leisure-and-culture/leisure-centres/retford-leisure-centre" },
      { label: "Retford United FC", url: "https://retfordunitedfc.co.uk/" },
      { label: "Retford Golf Club", url: "https://retfordgolfclub.co.uk/" },
    ],
  },
];
