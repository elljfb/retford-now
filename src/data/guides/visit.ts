import type { Guide } from "../types";

export const visitGuides: Guide[] = [
  {
    section: "visit",
    slug: "getting-to-retford",
    title: "How to get to Retford by train, bus and car",
    description: "Getting to Retford: LNER and Northern trains, the station, Retford Bus Station and its routes, driving from the A1, and getting into town.",
    intro:
      "For a small town, Retford is remarkably well connected. It sits on the East Coast Main Line between London and the north, has its own east–west rail line to Sheffield and Lincoln, and is a couple of miles from the A1. Here's everything you need to plan the journey.",
    photo: "station",
    updated: "2026-12-08",
    sections: [
      {
        heading: "By train",
        paragraphs: [
          "Retford station (Station Road, DN22 7DE) is managed by LNER and has two quite different sets of platforms.",
        ],
        list: [
          "Main-line (high-level) platforms: LNER trains to and from London King's Cross, typically around 1 hour 30 to 1 hour 40 minutes, and north to Doncaster, York and beyond. Not every LNER train stops at Retford, so check the timetable. Hull Trains also calls at Retford on some services.",
          "Low-level platforms: Northern trains between Sheffield and Lincoln, calling at Worksop and Gainsborough Central. Sheffield is about 35 minutes away. These platforms were built in 1965 when the famous flat crossing between the two lines was replaced by a dive-under.",
        ],
        photo: "stationLowLevel",
      },
      {
        heading: "Station facilities and access",
        paragraphs: [
          "National Rail lists step-free access to all platforms via lifts, toilets, accessible toilets, a Changing Places toilet and baby-changing facilities. A covered walkway links the main-line and low-level platforms. There's a Costa coffee shop, a taxi rank outside and pay car parks for rail users. Staffed hours vary by day; if you need help, book Passenger Assist through LNER or Northern in advance.",
        ],
      },
      {
        heading: "From the station into town",
        paragraphs: [
          "The Market Square is about 15 to 20 minutes' walk from the station, roughly 1km. Head out of the main entrance, follow Station Road and then the signs for the town centre. It's level most of the way. Taxis usually wait at the rank outside, or you can book one from a local firm.",
        ],
      },
      {
        heading: "By bus",
        paragraphs: [
          "Retford Bus Station is in the town centre, a short walk from the Market Square and Grove Street. It's an enclosed, staffed building with eight bays, real-time screens, seating and toilets, including an accessible toilet (RADAR key) and baby-changing. It's open Monday to Saturday, 7am to 7pm. When it's closed, buses are reached through an out-of-hours gate.",
        ],
        list: [
          "27: Hallcroft, Mattersey, Bawtry, Misson.",
          "29: Ranskill, Blyth, Harworth, Bircotes, Bawtry, Doncaster.",
          "99: Doncaster.",
          "43: Manton and Worksop.",
          "47 and 47A: town services to Hallcroft and Ordsall, up to every 30 minutes, with an hourly evening service.",
          "Sherwood Arrow: New Ollerton, Edwinstowe and Nottingham.",
          "2 and 2X: North Leverton, Sturton, Rampton, Saxilby and Lincoln.",
          "37 and 38: Tuxford and Newark.",
          "95 and 97: Gainsborough, via different villages.",
          "123: a circular route via Tiln Lane. 197: Walkeringham, Misterton and Gringley.",
        ],
        tip: "Routes and timetables change. Check bustimes.org or the operator (mostly Stagecoach East Midlands) for the day you're travelling, and note that many rural routes have no Sunday service.",
        photo: "busStation",
      },
      {
        heading: "By car",
        paragraphs: [
          "The A1 runs just west of Retford. From the south, leave at the Markham Moor junction and follow the A638 north into town, about 15 minutes. From the north or west, the A620 links Retford with the A1 near Ranby and continues west to Worksop. The A57, which passes a few miles south of town, runs west to Worksop and Sheffield and east to Lincoln; the A620 continues east from Retford to Gainsborough; and the A638 heads north to Bawtry and Doncaster.",
          "Rough drive times: Sheffield 40 minutes, Doncaster 25 minutes, Lincoln 40 minutes, Nottingham 50 minutes. See our car parking guide for where to leave the car.",
        ],
      },
      {
        heading: "By air",
        paragraphs: [
          "The most convenient major airports are East Midlands (about an hour by car) and Manchester (about an hour and three-quarters). Leeds Bradford is also within reach. From London's airports, the simplest option is to get to King's Cross and take a direct LNER train.",
        ],
      },
    ],
    faqs: [
      { q: "Does Retford have a train station?", a: "Yes. Retford station is on the East Coast Main Line with direct LNER trains to London King's Cross, plus Northern services between Sheffield and Lincoln from its low-level platforms." },
      { q: "How far is Retford station from the town centre?", a: "About 1km, a 15 to 20 minute walk to the Market Square." },
      { q: "Where is Retford bus station?", a: "In the town centre, a short walk from the Market Square and Grove Street. It's open Monday to Saturday, 7am to 7pm." },
    ],
    sources: [
      { label: "National Rail: Retford station", url: "https://www.nationalrail.co.uk/stations/retford/" },
      { label: "LNER: London King's Cross to Retford", url: "https://www.lner.co.uk/routes/london-kings-cross-to-retford-trains/" },
      { label: "Nottinghamshire County Council: Retford Bus Station", url: "https://www.nottinghamshire.gov.uk/transport/public-transport/bus-stations/retford-bus-station" },
      { label: "bustimes.org: Retford", url: "https://bustimes.org/localities/retford" },
    ],
  },
  {
    section: "visit",
    slug: "car-parking",
    title: "Car parking in Retford",
    description: "Every council car park in Retford town centre, how to pay, free Sunday parking, station parking and Blue Badge tips.",
    intro:
      "Parking in Retford is rarely a nightmare, but it helps to know where to head, especially on a Saturday market day. Bassetlaw District Council runs seven car parks around the town centre, all within a few minutes' walk of the Market Square.",
    photo: "stationCarPark",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Council car parks",
        places: [
          { name: "Chancery Lane (North) Central", address: "Chancery Lane, DN22 6EU", detail: "Right beside King's Park and a two-minute walk from the Square. Usually the first choice for the park and the market." },
          { name: "Chancery Lane (South) Central", address: "Chancery Lane, DN22 6EU", detail: "Next door to Chancery Lane North, and often a little quieter." },
          { name: "Churchgate Central", address: "Churchgate, DN22 6PA", detail: "Handy for St Swithun's, the library, Cannon Square and the Grove Street end of town." },
          { name: "Chapelgate", address: "Chapelgate, DN22 6PL", detail: "Close to Cannon Square and the cafés and pubs on Chapelgate." },
          { name: "Carolgate", address: "Carolgate, DN22 6AS", detail: "At the southern end of the main shopping street, near the canal and Town Wharf." },
          { name: "New Street", address: "New Street, DN22 6EA", detail: "A smaller car park a short walk from the centre." },
          { name: "West Street Central", address: "West Street, DN22 6ES", detail: "West of the Square, convenient for Bridgegate and West Retford." },
        ],
      },
      {
        heading: "How to pay and what it costs",
        paragraphs: [
          "Council car parks take payment through the RingGo app as well as machines on site. Charges and maximum stays differ between car parks, with shorter-stay rates in the most central ones. Check the tariff board when you arrive, because the signs on site are what's enforced.",
          "Parking in council car parks in Retford is free on Sundays and bank holidays, except Good Friday.",
        ],
      },
      {
        heading: "Railway station parking",
        paragraphs: [
          "Retford station has its own pay car parks, including a North Car Park, run separately from the council. Daily rates are higher than in town but suit commuters. Season tickets are available. Check the charges on the National Rail station page.",
        ],
      },
      {
        heading: "Supermarket car parks",
        paragraphs: [
          "Morrisons (Idle Valley Road), Asda (Wharf Road), Aldi (Carolgate) and Lidl (London Road) all have customer car parks with time limits that are enforced, often by camera. They're for shoppers, not for an afternoon in town.",
        ],
      },
      {
        heading: "Blue Badge and accessible parking",
        paragraphs: [
          "Council car parks have marked disabled bays. Check the signs for whether Blue Badge holders park free or for longer in each car park. Chancery Lane North is the closest level car park to both King's Park and the Market Square. The Square itself has cobbled and uneven areas, so allow for that when planning a route.",
        ],
      },
      {
        heading: "Market day tips",
        list: [
          "Thursday and Saturday mornings are the busiest, especially the third Saturday of the month when the farmers' and craft markets are on.",
          "Arrive before 10am for the best choice of spaces near the Square.",
          "If the central car parks are full, try Carolgate or New Street rather than circling.",
          "Or come by train: the station is a 15 to 20 minute walk from the market.",
        ],
      },
    ],
    faqs: [
      { q: "Is parking free in Retford on Sundays?", a: "Yes. Bassetlaw District Council's car parks in Retford are free on Sundays and bank holidays, except Good Friday." },
      { q: "Can I pay for parking in Retford by phone?", a: "Yes, council car parks accept the RingGo app." },
    ],
    sources: [
      { label: "Bassetlaw District Council: car parks in Retford", url: "https://bassetlaw.gov.uk/transport-streets-parking/parking-information/car-parks-in-retford" },
      { label: "National Rail: Retford station car parking", url: "https://www.nationalrail.co.uk/stations/retford/" },
    ],
  },
  {
    section: "visit",
    slug: "retford-market",
    title: "Retford Market: days, times and what to expect",
    description: "Retford Market runs on Thursdays and Saturdays in the Market Square, with antiques on Fridays and a farmers' and craft market on the third Saturday.",
    intro:
      "Retford has held a market for nearly 800 years, and it's still the heart of the town. If you only visit once, come on a market day.",
    photo: "saturdayMarket",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Market days at a glance",
        list: [
          "Thursday: general open-air market, about 8:30am to 2:30pm.",
          "Friday: antiques and collectors' market.",
          "Saturday: general open-air market, about 8:30am to 2:30pm, plus a smaller Saturday Butter Market with table pitches.",
          "Third Saturday of every month: a farmers' market and a craft market alongside the Saturday market. This is the town's \"Big Market Day\" and the busiest of the month.",
        ],
      },
      {
        heading: "What you'll find",
        paragraphs: [
          "The general market sells fresh fruit and veg, fish, meat, flowers and plants, clothing and household goods, with several traders who have been standing in the Square for years. The farmers' market brings local and regional producers selling meat, honey, jams, dairy, ice cream, bread and freshly prepared food and drink. The craft market adds handmade jewellery, cards, gifts and homeware.",
          "On Fridays the antiques and collectors' market is a happy hunting ground for bric-a-brac, vintage finds and collectables.",
        ],
      },
      {
        heading: "Nearly 800 years of trading",
        paragraphs: [
          "Retford's market rights go back to the 13th century. Henry III granted the town a charter for an annual fair in 1246, and in 1275 Edward I extended the town's rights to allow a Saturday market. The Square itself was probably used for livestock as well as goods in earlier centuries, and its Georgian buildings date from the town's coaching-era prosperity.",
          "Retford has seen big changes before, and the council is investing in the market's future. In 2026 it consulted traders and shoppers on new stall layouts for the Square.",
        ],
        photo: "marketSquare",
      },
      {
        heading: "Tips for visiting",
        list: [
          "Come early. The best produce goes first and things start winding down from early afternoon.",
          "Bring cash as a backup. Most traders take cards, but not all.",
          "Bring a bag, ideally a sturdy one if you're buying fruit and veg.",
          "Park in Chancery Lane North or South, or walk from the station in about 15 to 20 minutes.",
          "Make a morning of it: coffee in one of the cafés around the Square, the market, then King's Park or the museum.",
        ],
      },
      {
        heading: "Trading at Retford Market",
        paragraphs: [
          "Bassetlaw District Council runs the market and provides stalls and canopies. Single stalls start from around £15 to £18 a day depending on the market, with discounts for long-term bookings. To enquire, use the council's online form or call 01909 533533.",
        ],
      },
    ],
    faqs: [
      { q: "What days is Retford market?", a: "Thursdays and Saturdays, roughly 8:30am to 2:30pm, with an antiques and collectors' market on Fridays and farmers' and craft markets on the third Saturday of each month." },
      { q: "When is the Retford farmers' market?", a: "On the third Saturday of every month, in the Market Square alongside the regular Saturday market." },
      { q: "Is there a market in Retford on Sunday?", a: "No regular market runs on Sundays. Special events such as the Christmas market occasionally take place on a Sunday." },
    ],
    sources: [
      { label: "Bassetlaw District Council: Retford Market", url: "https://www.bassetlaw.gov.uk/sport-leisure-and-culture/markets/retford-market/" },
      { label: "Bassetlaw District Council: new proposals for Retford Market", url: "https://www.bassetlaw.gov.uk/media-centre/news/news-archive/news-february-2026/new-proposals-for-retford-market/" },
    ],
  },
  {
    section: "visit",
    slug: "where-to-stay",
    title: "Where to stay in and around Retford",
    description: "Hotels, inns and guest houses in Retford and nearby, from the West Retford Hotel and Kings Park Hotel to Ye Olde Bell at Barnby Moor.",
    intro:
      "Retford doesn't have big chain hotels, which I count as a plus. Instead you'll find a Georgian manor house hotel, a converted police station, a couple of guest houses and, just up the road, one of the most famous coaching inns on the old Great North Road. Prices vary a lot by season and day, so compare the hotel's own site with booking platforms.",
    photo: "yeOldeBell",
    updated: "2026-12-08",
    sections: [
      {
        heading: "In Retford",
        places: [
          { name: "The West Retford Hotel", address: "24 North Road, DN22 7XG", detail: "An 18th-century manor house set in more than four acres of gardens in West Retford, operating as a Best Western Plus, with a restaurant and parking. About a 10-minute walk to the Square." },
          { name: "Kings Park Hotel and The Old Police Station", address: "Exchange Street, DN22 6BT", detail: "A town-centre hotel close to Bassetlaw Museum and King's Park. Its bar and restaurant, The Old Police Station, occupies the former police station, with some tables in the old cells, and serves breakfast, lunch and dinner." },
          { name: "The Elms Hotel", address: "London Road, DN22 7DX", detail: "A hotel with a restaurant on the London Road approach to town, convenient for drivers coming from the south." },
          { name: "Tanamara Guesthouse", address: "167 Moorgate, DN22 6TL", detail: "A smaller guest house on Moorgate, walkable to the town centre." },
          { name: "Turks Head", address: "39 Grove Street, DN22 6LA", detail: "The historic town-centre pub lists rooms as one of its facilities. Ideal if you want to be a staggering distance from the bar." },
        ],
      },
      {
        heading: "Just outside town",
        places: [
          { name: "Ye Olde Bell Hotel & Spa", address: "Barnby Moor, DN22 8QS (about 3 miles north)", detail: "A 17th-century coaching inn on the old Great North Road, now a four-star hotel with a spa, restaurants and free parking. It's the place for a special occasion or a pampering weekend." },
        ],
        paragraphs: [
          "Self-catering cottages and farm B&Bs are scattered through the villages around Retford and towards Clumber Park, and are worth searching for if you have a car.",
        ],
      },
      {
        heading: "Choosing where to stay",
        list: [
          "Arriving by train? The Kings Park Hotel, the Turks Head and the town-centre options are easiest. The station is about 1km from the Square.",
          "Driving and want peace and parking? The West Retford Hotel or Ye Olde Bell.",
          "Visiting Clumber Park and Sherwood? Anywhere on the west side of town, or a cottage towards Babworth and Ranby, saves time.",
        ],
      },
    ],
    sources: [
      { label: "Visit Nottinghamshire: Ye Olde Bell", url: "https://www.visit-nottinghamshire.co.uk/stay/ye-olde-bell-hotel-and-spa-p354031" },
      { label: "CAMRA: The Old Police Station", url: "https://camra.org.uk/pubs/old-police-station-retford-167084" },
    ],
  },
  {
    section: "visit",
    slug: "day-out-in-retford",
    title: "A day out in Retford: a ready-made itinerary",
    description: "A tried-and-tested one-day itinerary for Retford: market morning, lunch in town, King's Park, the canal and a pint in a historic pub.",
    intro:
      "This is the day I'd plan for a friend visiting Retford for the first time. It works best on a Thursday or Saturday, when the market's on, and it's all on foot. Allow from about 9:30am to late afternoon.",
    photo: "marketSquare",
    updated: "2026-12-08",
    sections: [
      {
        heading: "9:30am: coffee and the Square",
        paragraphs: [
          "Start with a coffee at one of the cafés around the Square or on Chapelgate. Then walk the market while it's at its busiest. Look up at the Georgian buildings, find the Broad Stone in front of the 1868 Town Hall, and pay your respects at the 1921 war memorial.",
        ],
      },
      {
        heading: "10:30am: Cannon Square and St Swithun's",
        paragraphs: [
          "Walk round to Cannon Square to see the Sebastopol Cannon, captured in the Crimean War and placed here in 1859. St Swithun's Church is right behind it, and if it's open, step in to see the Victorian glass. Then wander down Churchgate past the Sloswicke's Hospital almshouses.",
        ],
        photo: "cannon",
      },
      {
        heading: "11:15am: Bassetlaw Museum",
        paragraphs: [
          "Head along Grove Street to Amcott House and Bassetlaw Museum. It's free, and 45 minutes is enough to see the highlights, including the town's 1313 charter.",
        ],
      },
      {
        heading: "12:30pm: lunch",
        paragraphs: [
          "Retford has plenty of independent options. Try somewhere on Carolgate or Grove Street, or a pub lunch at the Dominie Cross or The Old Police Station. Our cafés and restaurants guides list what's open.",
        ],
      },
      {
        heading: "2pm: King's Park",
        paragraphs: [
          "Walk down Chancery Lane into King's Park. Stroll through the formal gardens on the east bank of the Idle, cross the footbridge and, in summer, grab an ice cream from the kiosk.",
        ],
      },
      {
        heading: "3pm: the canal",
        paragraphs: [
          "Leave the park on its western side and pick up the Chesterfield Canal towpath at West Retford Lock. Follow it east over the Idle Aqueduct and past Retford Town Lock to the Town Wharf, where narrowboats moor beside an old brick warehouse. Come up at Carolgate Bridge.",
        ],
        photo: "canalTownLock",
      },
      {
        heading: "4pm: a pint somewhere historic",
        paragraphs: [
          "Finish at the Turks Head on Grove Street, with its 1930s oak-panelled interior, or seek out the tiny Beer Under The Clock in Town Hall Yard for a changing range of real ales. If you're heading home by train, the station is a 15 to 20 minute walk.",
        ],
      },
      {
        heading: "If it's raining",
        paragraphs: [
          "Swap the park and canal for a longer museum visit, the library on Churchgate and a leisurely lunch. If you have a car, the Idle Valley visitor centre and café is a five-minute drive north.",
        ],
      },
    ],
    sources: [
      { label: "Bassetlaw District Council: Retford Market", url: "https://www.bassetlaw.gov.uk/sport-leisure-and-culture/markets/retford-market/" },
    ],
  },
  {
    section: "visit",
    slug: "weekend-in-retford",
    title: "A weekend in Retford and the Mayflower country",
    description: "A two-day itinerary based in Retford: the town and canal on day one, then Clumber Park, Babworth and Scrooby or Idle Valley on day two.",
    intro:
      "Two days gives you time to see Retford properly and explore the countryside around it, including the villages where the Pilgrim Fathers' story began. This plan assumes you arrive on a Saturday morning and have a car for day two.",
    photo: "babworthChurch",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Saturday: Retford",
        list: [
          "Morning: the Saturday market (or the full Big Market Day if it's the third Saturday), the Town Hall, the Broad Stone and Cannon Square.",
          "Late morning: Bassetlaw Museum on Grove Street (closed Sundays, so Saturday is your chance).",
          "Lunch: in town. Grove Street, Carolgate and Chapelgate have plenty of options.",
          "Afternoon: King's Park and the canal loop via West Retford Lock and the Town Wharf.",
          "Evening: dinner in town, then a show at the Majestic or Retford Little Theatre if something's on, or a pint at the Turks Head.",
        ],
      },
      {
        heading: "Sunday option A: Pilgrims and parkland",
        list: [
          "Morning: drive five minutes west to All Saints' Church, Babworth, where Richard Clyfton preached to William Brewster and William Bradford. Continue north to Scrooby (about 15 minutes) to see St Wilfrid's Church and the site of Scrooby Manor, Brewster's home.",
          "Lunch: a pub lunch in one of the villages, or back towards Retford.",
          "Afternoon: Clumber Park for a lakeside walk to the chapel, or hire bikes for the Limetree Avenue cycle route.",
        ],
        photo: "scroobyChurch",
      },
      {
        heading: "Sunday option B: wildlife and water",
        list: [
          "Morning: Idle Valley Nature Reserve. Arrive at 9am for the birds and walk one of the longer waymarked routes.",
          "Lunch: the Idle Valley visitor centre café.",
          "Afternoon: a longer towpath walk east from Retford towards Clarborough, or across the Trent to Gainsborough Old Hall.",
        ],
      },
      {
        heading: "Practical notes",
        list: [
          "Town-centre council car parks are free on Sundays.",
          "Bus services are very limited on Sundays and Retford Bus Station is closed, so plan around the car or train.",
          "Many independent cafés and shops close on Sundays; pubs and the Idle Valley café are your best bets.",
          "See our where to stay guide for hotels and guest houses.",
        ],
      },
    ],
    sources: [
      { label: "Visit Nottinghamshire: the Mayflower Trail", url: "https://www.visit-nottinghamshire.co.uk/ideas-and-inspiration/mayflower-pilgrims/the-mayflower-trail" },
      { label: "National Trust: Clumber Park", url: "https://www.nationaltrust.org.uk/visit/nottinghamshire-lincolnshire/clumber-park" },
    ],
  },
  {
    section: "visit",
    slug: "best-time-to-visit",
    title: "Best time to visit Retford: events through the year",
    description: "When to visit Retford, month by month: Big Market Days, Charter Day, summer in King's Park, Heritage Open Days, murmurations and the Christmas lights.",
    intro:
      "Retford is worth a visit any time of year, but timing makes a difference. Market days bring the town to life, and a handful of annual events are worth planning around. Here's what happens when.",
    photo: "kingsParkAutumn",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Every week and every month",
        list: [
          "Thursday and Saturday: the general market in the Square.",
          "Friday: antiques and collectors' market.",
          "Third Saturday of the month: Big Market Day, with the farmers' and craft markets.",
        ],
      },
      {
        heading: "Winter (December to February)",
        paragraphs: [
          "Quieter in town, but a great time for wildlife. Idle Valley's lakes fill with wintering ducks, and on still evenings starling murmurations can be spectacular. In February, Hodsock Priory near Blyth opens its snowdrop walks. The towpath and river paths can flood after heavy rain, so check conditions.",
        ],
      },
      {
        heading: "Spring (March to May)",
        paragraphs: [
          "King's Park's gardens wake up, nesting swans appear at the Town Wharf, and the King's Park kiosk reopens in April. The Charter Trustees mark Charter Day on the May Day bank holiday, keeping alive Retford's civic traditions. The splash park usually opens in May.",
        ],
      },
      {
        heading: "Summer (June to August)",
        paragraphs: [
          "The best time for King's Park, with the splash park, tennis courts, kiosk and summer events at the performance area, including Panto in the Park. Long evenings are perfect for the canal towpath. Note that Idle Valley's car park closes at 7pm.",
        ],
      },
      {
        heading: "Autumn (September to November)",
        paragraphs: [
          "Heritage Open Days in September often open buildings that are normally closed. King's Park's trees put on a good show in October. The season ends with the Retford Christmas Market and Lights Switch-On, usually on a Sunday in late November, with stalls in the Square from mid-morning, entertainment and the lights going on at around 5pm.",
        ],
      },
      {
        heading: "The weather",
        paragraphs: [
          "Retford is in one of the drier parts of England, with average annual rainfall of around 685mm, but the River Idle's wide floodplain means heavy, prolonged rain can still cause flooding, as it did in 2007, 2019 and 2023. Summers are generally mild and winters cold rather than severe. Check the Met Office forecast before an outdoor day.",
        ],
      },
    ],
    sources: [
      { label: "Bassetlaw District Council: events diary", url: "https://www.bassetlaw.gov.uk/media-centre/events/" },
      { label: "Heritage Open Days", url: "https://www.heritageopendays.org.uk/" },
      { label: "Met Office: Retford forecast", url: "https://www.metoffice.gov.uk/weather/forecast/" },
    ],
  },
  {
    section: "visit",
    slug: "accessible-retford",
    title: "Accessible Retford: toilets, step-free routes and facilities",
    description: "Accessibility in Retford: step-free station access, Changing Places and public toilets, accessible venues, parking and surfaces to watch.",
    intro:
      "Retford's flat terrain makes it easier to get around than many historic towns, but there are cobbles, kerbs and old buildings to contend with. This guide gathers what I know about access in town, and where to find detailed, verified information.",
    photo: "busStation",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Arriving",
        list: [
          "Railway station: step-free access to all platforms via lifts, plus accessible toilets, a Changing Places toilet and baby-changing. Book Passenger Assist with LNER or Northern before you travel.",
          "Bus station: fully accessible entrances, low-floor boarding bays, an accessible toilet (RADAR key) and baby-changing. Open Monday to Saturday, 7am to 7pm.",
          "Council car parks have disabled bays. Chancery Lane North is the closest to both the Square and King's Park.",
        ],
      },
      {
        heading: "Public toilets",
        list: [
          "Retford Bus Station: accessible toilet and baby-changing, Monday to Saturday, 7am to 7pm.",
          "Retford railway station: accessible and Changing Places toilets during station opening hours.",
          "King's Park: toilets through the kiosk, seasonally (roughly April to September).",
          "Idle Valley Nature Reserve visitor centre: accessible toilet and baby-changing, daily 9am to 4pm.",
        ],
        paragraphs: [
          "Many cafés and pubs will let you use their facilities if you're a customer, but don't count on it for non-customers.",
        ],
      },
      {
        heading: "Getting around the centre",
        paragraphs: [
          "The town centre is broadly level. The Market Square has cobbled and setted areas that can be uncomfortable for wheelchair users and people with walking aids, and on market days the aisles between stalls are narrow. Carolgate's pedestrianised section is easier going.",
        ],
      },
      {
        heading: "Venues",
        list: [
          "King's Park: generally level paths through the formal gardens. There's an AccessAble guide.",
          "Bassetlaw Museum: a Georgian house with some steps. There's an AccessAble guide, and you can ring ahead to check which rooms you can reach.",
          "The Majestic Theatre: an older building receiving investment in accessibility improvements. Contact the box office about seating and access.",
          "Beer Under The Clock: step-free access via a ramp at the front door.",
          "The Dominie Cross (Wetherspoon): listed with disabled access.",
          "Idle Valley Nature Reserve: disabled parking, and many trails suitable for wheelchairs and pushchairs.",
        ],
      },
      {
        heading: "Detailed, verified information",
        paragraphs: [
          "AccessAble publishes detailed, surveyed access guides for a number of places in Retford, including King's Park and Bassetlaw Museum, with measurements and photos. It's far more reliable than any general description, including this one. If a venue isn't covered, ring ahead and ask about the specific things you need, such as door widths, steps, seating, hearing loops or quiet spaces.",
        ],
      },
    ],
    sources: [
      { label: "AccessAble: Retford", url: "https://www.accessable.co.uk/" },
      { label: "National Rail: Retford station accessibility", url: "https://www.nationalrail.co.uk/stations/retford/" },
      { label: "Nottinghamshire County Council: Retford Bus Station", url: "https://www.nottinghamshire.gov.uk/transport/public-transport/bus-stations/retford-bus-station" },
    ],
  },
];
