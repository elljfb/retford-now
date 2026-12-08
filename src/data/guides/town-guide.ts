import type { Guide } from "../types";

const FSA = { label: "Food Standards Agency: food hygiene ratings", url: "https://ratings.food.gov.uk/" };

export const townGuides: Guide[] = [
  {
    section: "town-guide",
    slug: "retford-town-centre",
    title: "Retford town centre: a street-by-street guide",
    description: "Find your way around Retford town centre: the Market Square, Carolgate, Bridgegate, Grove Street, Churchgate, Chapelgate and Cannon Square.",
    intro:
      "Retford's centre is compact. You can cross it in ten minutes, and it's laid out around one big Georgian square with streets running off each corner. Once you know which street is which, it's easy to find your way around. Here's a resident's orientation.",
    photo: "squareNorthSide",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The Market Square",
        paragraphs: [
          "Everything starts here. The Square is lined with three-storey Georgian buildings and dominated by the 1868 Town Hall, with the Broad Stone in front and the 1921 war memorial nearby. The market fills it on Thursdays and Saturdays, and on the third Saturday of the month the farmers' and craft markets arrive too. The narrow arch beside the Town Hall leads into Town Hall Yard, home to the Beer Under The Clock pub.",
        ],
        photo: "warMemorial",
      },
      {
        heading: "Carolgate",
        paragraphs: [
          "Retford's main shopping street runs south from the Square to the canal. The northern end is pedestrianised and has most of the national names (Boots, Superdrug, Holland & Barrett, TG Jones, Card Factory, Costa, Greggs), mixed in with independent cafés such as Honey & Fig and Mamma Giusi's. Further south you'll find Deli and Dine, the Bay Tree, Aldi, the Brew Shed and finally Carolgate Bridge and the Town Wharf on the Chesterfield Canal.",
        ],
        photo: "carolgatePedestrianised",
      },
      {
        heading: "Bridgegate and West Retford",
        paragraphs: [
          "Bridgegate leads west from the Square, past the old White Hart coaching inn, over the River Idle and into West Retford. It's a mix of independent shops, takeaways and cafés, including the Leaky Teacup, and some fine Georgian houses further along. The milestone on Bridgegate reads \"London 144½ miles, York 55 miles\", a reminder that this was once the Great North Road.",
        ],
        photo: "bridgegate",
      },
      {
        heading: "Grove Street",
        paragraphs: [
          "Running east from the Square, Grove Street is Retford's restaurant row and one of its prettiest streets. Within a few hundred metres you'll find Thai, Nepalese and Indian, Cantonese and Turkish food, No 5 Restaurant & Wine Bar, the historic Turks Head pub, the Dominie Cross (Wetherspoon) and, further along, Bassetlaw Museum in Amcott House.",
        ],
      },
      {
        heading: "Churchgate, Chapelgate and Cannon Square",
        paragraphs: [
          "North-east of the Square, Cannon Square has the Sebastopol Cannon and St Swithun's Church. Churchgate runs past the church, the library and Sloswicke's Hospital, and has some of the town's best independent food shops, including the Cheese Boutique and Robert Foster Farmer Butcher. Chapelgate, which is thought to take its name from St Swithun's medieval chantry chapels, has cafés and the Ye Olde Sun Inn.",
        ],
        photo: "cannonSquare",
      },
      {
        heading: "Exchange Street and the Buttermarket",
        paragraphs: [
          "Just off the Square, Exchange Street is home to the former police station, now the Old Police Station bar and restaurant and part of the Kings Park Hotel, plus Buttermarket House and Kenny's Fish and Chips. Continue south-west and you reach Chancery Lane, the car parks and King's Park.",
        ],
      },
      {
        heading: "Practicalities",
        list: [
          "Car parks: Chancery Lane North and South, Churchgate, Chapelgate, Carolgate, New Street and West Street. Free on Sundays and bank holidays except Good Friday.",
          "Toilets: Retford Bus Station (Monday to Saturday, 7am to 7pm) and, in season, King's Park.",
          "Cash machines: on Carolgate and around the Square.",
          "Station: about a 15 to 20 minute walk from the Square.",
        ],
      },
    ],
    sources: [
      { label: "Bassetlaw District Council: car parks in Retford", url: "https://bassetlaw.gov.uk/transport-streets-parking/parking-information/car-parks-in-retford" },
      FSA,
    ],
  },
  {
    section: "town-guide",
    slug: "shops",
    title: "Shopping in Retford: independent shops, high street and supermarkets",
    description: "Where to shop in Retford: independent food shops and boutiques, Carolgate's high-street names, the market and the town's supermarkets.",
    intro:
      "Retford's shopping is a healthy mix of independents, a solid core of high-street names and one of the better traditional markets in the region. Carolgate has fewer empty units than many towns its size. Here's where to go for what.",
    photo: "carolgate",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Food shops",
        places: [
          { name: "The Cheese Boutique", address: "Rear of 35 Churchgate", detail: "A specialist cheese shop tucked away off Churchgate." },
          { name: "Robert Foster Farmer Butcher", address: "45 Churchgate", detail: "A farmer-butcher on Churchgate." },
          { name: "Deli and Dine", address: "80 Carolgate", detail: "A delicatessen, wine shop and café rolled into one." },
          { name: "Good Health Boutique", address: "73 Carolgate", detail: "An independent health food shop." },
          { name: "Cooplands", address: "34 Carolgate", detail: "A regional bakery chain, for bread, pies and sandwiches." },
          { name: "Retford Market", address: "The Square", detail: "Thursday and Saturday for fruit and veg, fish, meat and flowers, plus the farmers' market on the third Saturday of the month." },
        ],
      },
      {
        heading: "Independent shops and boutiques",
        places: [
          { name: "The Hummingbird Collective", address: "21 The Square", detail: "An independent shop on the Market Square." },
          { name: "House of Plants", address: "3 Grove Street", detail: "A plant shop with its own café, Little Leaf." },
          { name: "Fifth Avenue Boutique", detail: "An independent fashion boutique." },
        ],
        paragraphs: [
          "The streets around the Square, particularly Bridgegate, Churchgate, Chapelgate and Grove Street, are where most of Retford's smaller independent shops, salons and services are found. It's worth a wander rather than sticking to Carolgate. Independent businesses change hands more often than chains, so if you're making a special trip, check the shop's social media first.",
        ],
      },
      {
        heading: "High-street names on Carolgate",
        paragraphs: [
          "Carolgate is the main shopping street and has most of the chains: Boots, Superdrug, Holland & Barrett, TG Jones (formerly WH Smith), Card Factory, Savers, Edinburgh Woollen Mill and B&M, with Poundstretcher on the Square and Sports Direct on Bridgegate. There are Costa and Greggs branches too.",
        ],
      },
      {
        heading: "Supermarkets",
        places: [
          { name: "Morrisons", address: "Idle Valley Road, DN22 7XD", detail: "The town's largest supermarket, north of the centre, with an in-store café." },
          { name: "Asda", address: "Wharf Road, DN22 6EN", detail: "Close to the town centre, near Retford Little Theatre." },
          { name: "Aldi", address: "Carolgate", detail: "At the southern end of Carolgate." },
          { name: "Lidl", address: "London Road, DN22 6AZ", detail: "On the southern approach to town." },
          { name: "Morrisons Daily", address: "Moorgate", detail: "A convenience store for top-up shopping." },
        ],
      },
      {
        heading: "Further afield",
        paragraphs: [
          "For department stores and bigger fashion chains, residents head to Meadowhall in Sheffield, Doncaster's Frenchgate Centre or Lincoln, all within about 40 minutes by car or a direct train. For a different kind of independent shopping trip, Bawtry, 15 minutes north, is worth a look.",
        ],
      },
    ],
    sources: [
      FSA,
      { label: "Bassetlaw District Council: Retford Market", url: "https://www.bassetlaw.gov.uk/sport-leisure-and-culture/markets/retford-market/" },
    ],
  },
  {
    section: "town-guide",
    slug: "cafes",
    title: "Cafés and coffee shops in Retford",
    description: "Where to get coffee, cake and lunch in Retford: independent cafés on Carolgate, Bridgegate, Chapelgate, Churchgate and the Market Place.",
    intro:
      "Retford has a surprisingly strong café scene for its size, and most of it is independent. Every café listed here was on the Food Standards Agency register with a food hygiene rating when I last checked in December 2026. Opening hours vary a lot, and several close by mid-afternoon or on Sundays, so check before making a special trip.",
    photo: "churchgate",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Carolgate",
        places: [
          { name: "Honey & Fig", address: "41 Carolgate", detail: "A popular, bright independent café on the main street, good for coffee, cakes and lunch." },
          { name: "Mamma Giusi's", address: "18 Carolgate", detail: "An Italian café, consistently well reviewed." },
          { name: "Deli and Dine", address: "80 Carolgate", detail: "A delicatessen, wine shop and café rolled into one. Good for a leisurely lunch." },
          { name: "The Bay Tree", address: "86 Carolgate", detail: "A café, bistro and bar towards the canal end of Carolgate." },
          { name: "Bagel & Bean", address: "22 Carolgate", detail: "Bagels and coffee." },
          { name: "Edi'z", address: "32 Carolgate", detail: "A café on the pedestrianised part of Carolgate." },
        ],
      },
      {
        heading: "Around the Square and Market Place",
        places: [
          { name: "Hidden Gem Tea Rooms", address: "6 Market Place", detail: "A traditional tea room just off the Square." },
          { name: "Butterwick Bakes", address: "9 Market Place", detail: "A bakery café." },
          { name: "Oliver's Retreat", address: "22 The Square", detail: "A café overlooking the Market Square, handy on market days." },
          { name: "Mollie Rocker Bakery", address: "Buttermarket House, Exchange Street", detail: "A bakery in Buttermarket House." },
        ],
      },
      {
        heading: "Chapelgate and Churchgate",
        places: [
          { name: "Harry's Coffee House", address: "6 Chapelgate", detail: "A cosy independent coffee house." },
          { name: "Reformer Coffee House", address: "28 Chapelgate", detail: "Another independent coffee stop on Chapelgate." },
          { name: "The Shared Cup", address: "1 Churchgate", detail: "A café at the Cannon Square end of Churchgate." },
          { name: "The Diner at Number Four", address: "4 Churchgate", detail: "A diner-style café." },
        ],
      },
      {
        heading: "Bridgegate, Grove Street and West Street",
        places: [
          { name: "Leaky Teacup", address: "25 Bridgegate", detail: "A small, well-loved independent café." },
          { name: "Woodaroma", address: "2 Bridgegate Centre", detail: "A café in the Bridgegate Centre." },
          { name: "Little Leaf Café", address: "3 Grove Street", detail: "Inside the House of Plants shop. Coffee surrounded by greenery." },
          { name: "The Chocolate Kitchen", address: "5 West Street", detail: "Chocolate and sweet treats." },
        ],
      },
      {
        heading: "Out of the centre",
        places: [
          { name: "Idle Valley visitor centre café", address: "Off North Road, DN22 8RQ", detail: "Open daily 9am to 4pm, with food until 3:30pm. Vegetarian, vegan and gluten-free options, and lake views. Dog-friendly." },
          { name: "Costa at Retford station", address: "Station Road", detail: "Useful if you're waiting for a train." },
        ],
      },
      {
        heading: "Tips",
        list: [
          "Saturday mornings are the busiest time, especially on the third Saturday of the month.",
          "Many independents close mid-afternoon and some close on Sundays and Mondays.",
          "If you have an allergy, speak to staff before ordering. Every café should be able to tell you about the 14 major allergens.",
          "Check a café's food hygiene rating on the FSA website. The rating sticker should also be displayed in the window.",
        ],
      },
    ],
    sources: [FSA],
  },
  {
    section: "town-guide",
    slug: "restaurants",
    title: "Restaurants and takeaways in Retford",
    description: "Where to eat in Retford: Grove Street's Thai, Nepalese, Indian and Cantonese restaurants, pub dining, pizza, fish and chips and takeaways.",
    intro:
      "Grove Street is Retford's unofficial restaurant row, with a run of independent places offering food from across Asia, and there's plenty more around the Square, Bridgegate and Churchgate. Every business listed here was on the Food Standards Agency register when I checked in December 2026. Menus and hours change, so check ahead, and book on Friday and Saturday nights.",
    photo: "groveStreet",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Grove Street",
        places: [
          { name: "No 5 Restaurant & Wine Bar", address: "5 Grove Street", detail: "A restaurant and wine bar at the Square end of Grove Street." },
          { name: "Thai Bowl", address: "15 Grove Street", detail: "Thai food." },
          { name: "Gurkha Tandoori", address: "17 Grove Street", detail: "Nepalese and Indian cooking." },
          { name: "Everest Tandoori", address: "22 Grove Street", detail: "Nepalese and Indian." },
          { name: "Fred's Cantonese Restaurant", address: "35 Grove Street", detail: "A Cantonese restaurant." },
          { name: "Maira's Kitchen", address: "44 Grove Street", detail: "A restaurant and café further along Grove Street." },
          { name: "Topkapi", address: "4 Grove Street", detail: "A Turkish takeaway." },
        ],
      },
      {
        heading: "Around the Square and Bridgegate",
        places: [
          { name: "The Bull & Lobster at the White Hart", address: "White Hart Courtyard, Bridgegate", detail: "Dining in the courtyard of the historic White Hart coaching inn." },
          { name: "Rondo Lounge", address: "20 The Square", detail: "A café-bar in the former Broad Stone building on the Square, serving food and drinks through the day." },
          { name: "The Vault", address: "27 The Square", detail: "A restaurant and bar on the Square." },
          { name: "Ten Green Bottles", address: "15 The Square", detail: "Food and drink on the Market Square." },
        ],
      },
      {
        heading: "Pub and hotel dining",
        places: [
          { name: "The Old Police Station", address: "Exchange Street", detail: "Part of the Kings Park Hotel. Breakfast, lunch and dinner, with some tables in the old cells." },
          { name: "The Dominie Cross (Wetherspoon)", address: "38 Grove Street", detail: "Open from 8am for breakfast, with food all day. Family-friendly with a large outdoor area." },
          { name: "The West Retford Hotel", address: "24 North Road", detail: "Restaurant in an 18th-century manor house." },
          { name: "Ye Olde Bell", address: "Barnby Moor (3 miles)", detail: "Restaurant dining in a 17th-century coaching inn. One for a special occasion." },
        ],
      },
      {
        heading: "Takeaways",
        places: [
          { name: "Kenny's Fish and Chips", address: "4 Exchange Street", detail: "Fish and chips just off the Square." },
          { name: "The Saucy Pizza Co", address: "102 Carolgate", detail: "Pizza." },
          { name: "Pizza Piccante", address: "10 Bridgegate", detail: "Pizza takeaway." },
          { name: "Valentinos", address: "12 Churchgate", detail: "Takeaway on Churchgate." },
          { name: "Charcoal Grill", address: "7 Churchgate", detail: "Grill takeaway." },
          { name: "China Kitchen", address: "16 Churchgate", detail: "Chinese takeaway." },
          { name: "Lucky Days", address: "20 Bridgegate", detail: "Takeaway on Bridgegate." },
          { name: "Jade Garden", address: "Hong Kong House, 55 Moorgate", detail: "Chinese takeaway in the distinctive Hong Kong House on Moorgate." },
          { name: "Retford Salad Bar", address: "6 Bridgegate", detail: "Fresh salads and lighter lunches to take away." },
        ],
        paragraphs: [
          "Delivery apps cover much of Retford, but many local takeaways also take phone orders directly, which usually saves the business a commission.",
        ],
      },
      {
        heading: "Allergies and dietary needs",
        paragraphs: [
          "By law, food businesses must be able to tell you whether a dish contains any of the 14 major allergens. Ask before ordering, and don't rely on an old online menu. For takeaways, mention allergies when you order, not when you collect.",
        ],
      },
    ],
    faqs: [
      { q: "Where is the best area to eat out in Retford?", a: "Grove Street, which runs east from the Market Square, has the biggest concentration of restaurants, with Thai, Nepalese and Indian, Cantonese and Turkish options plus a wine bar and two pubs serving food." },
      { q: "Is there a Wetherspoon in Retford?", a: "Yes, the Dominie Cross at 38 Grove Street, named after the medieval cross that marked Retford's southern boundary." },
    ],
    sources: [FSA],
  },
  {
    section: "town-guide",
    slug: "pubs-and-bars",
    title: "Pubs and bars in Retford",
    description: "A local's guide to Retford's pubs: the historic Turks Head, real ale at Beer Under The Clock, the Dominie Cross, Carolgate bars and locals' pubs.",
    intro:
      "Retford is a good pub town. It has a CAMRA-recognised real-ale bar tucked behind the Town Hall, one of the best-preserved 1930s pub interiors in the country, a Wetherspoon in a former car showroom and a scattering of proper locals. Here's where to drink, as of December 2026.",
    photo: "turksHead",
    updated: "2026-12-08",
    sections: [
      {
        heading: "The ones to seek out",
        places: [
          { name: "Turks Head", address: "39 Grove Street, DN22 6LA", detail: "Rebuilt in 1936 with a stone ground floor, a mock-Tudor upper storey and a coaching arch. Inside, CAMRA rates the oak-panelled interior as of special national historic interest, with copper-hooded fireplaces bearing Turk's-head symbols, original bell-pushes and the rare pub game Ring the Bull. Serves Timothy Taylor's Landlord plus changing guest ales, and has a beer garden at the back." },
          { name: "Beer Under The Clock", address: "3 Town Hall Yard, DN22 6DU", detail: "Through the arch beside the Town Hall. Formerly BeerHeadZ, this small, friendly bar serves four or five changing real ales, often including a dark beer, plus real ciders. It was a local CAMRA Pub of the Year nominee in 2022 and 2023, is in the Good Beer Guide, and hosts a Monday jam night, comedy and an annual beer festival. Step-free via a ramp." },
          { name: "The Dominie Cross", address: "38 Grove Street, DN22 6JR", detail: "Retford's Wetherspoon, named after the stone cross that marked the town's medieval southern boundary. It's in a former car showroom and supermarket, has old Retford photographs on the walls, a large heated outdoor area and is open from 8am." },
        ],
        photo: "turksHead",
      },
      {
        heading: "Town-centre pubs and bars",
        places: [
          { name: "Ye Olde Sun Inn", address: "14 Chapelgate", detail: "A traditional pub near Cannon Square." },
          { name: "Vine Inn", address: "13 Churchgate", detail: "A town-centre local facing Cannon Square." },
          { name: "Galway Arms", address: "64 Bridgegate", detail: "A pub on Bridgegate, towards West Retford." },
          { name: "The Brew Shed", address: "104 to 106 Carolgate", detail: "A bar at the canal end of Carolgate." },
          { name: "Idle Valley Tap", address: "Carolgate", detail: "A bar on Carolgate." },
          { name: "The Old Police Station", address: "Exchange Street", detail: "A bar and restaurant in the former police station, open from breakfast until late." },
          { name: "The White Lion", address: "35 West Street", detail: "A traditional pub west of the Square." },
        ],
      },
      {
        heading: "A little further out",
        places: [
          { name: "Brick and Tile", address: "81 Moorgate", detail: "A pub on Moorgate associated with a small local brewery." },
          { name: "The Black Boy", address: "14 Moorgate", detail: "A long-standing local on Moorgate." },
          { name: "The Ship", address: "Wharf Road", detail: "A pub on Wharf Road, near Retford Little Theatre." },
          { name: "King & Miller", address: "North Road", detail: "A pub on the North Road out towards Idle Valley." },
          { name: "The Gate Inn", address: "Ordsall", detail: "A village-style pub in old Ordsall." },
        ],
      },
      {
        heading: "Out of town",
        paragraphs: [
          "For a country pub, head to the villages along the canal or towards Clumber Park. Ye Olde Bell at Barnby Moor has a bar in a historic coaching inn, and the Pilgrim Fathers pub at Scrooby is a fitting stop on a Mayflower Trail day.",
        ],
      },
      {
        heading: "Getting home",
        paragraphs: [
          "The last town buses to Ordsall and Hallcroft leave the bus station at around 11pm, but most rural routes finish much earlier and there's no Sunday service on many routes. Taxis wait at the station rank, but book ahead on busy weekend nights. Never drink and drive. North Nottinghamshire's country roads are unforgiving.",
        ],
      },
    ],
    faqs: [
      { q: "What is the oldest pub in Retford?", a: "Several town-centre pubs and inns, including the White Hart on Bridgegate, have 18th-century or older origins as coaching inns. The Turks Head's present building dates from its 1936 rebuild but stands on an older pub site." },
      { q: "Where can I find real ale in Retford?", a: "Beer Under The Clock in Town Hall Yard and the Turks Head on Grove Street are the two best bets. The Dominie Cross also serves cask ale and runs beer festivals." },
    ],
    sources: [
      { label: "CAMRA: Turks Head, Retford", url: "https://camra.org.uk/pubs/166947" },
      { label: "CAMRA: Beer Under The Clock", url: "https://camra.org.uk/index.php/pubs/167045" },
      { label: "CAMRA: Dominie Cross", url: "https://camra.org.uk/pubs/dominie-cross-retford-166929" },
      FSA,
    ],
  },
];
