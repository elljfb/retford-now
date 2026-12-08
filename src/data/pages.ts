import type { PhotoKey } from "./photos";
import { CONTACT_EMAIL } from "./site";

export interface PageSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
}

export interface SupportingPage {
  slug: string;
  title: string;
  description: string;
  intro: string;
  photo: PhotoKey;
  sections: PageSection[];
  contactEmail?: string;
  showPhotoCredits?: boolean;
  updated: string;
}

export const supportingPages: SupportingPage[] = [
  {
    slug: "about",
    title: "About Retford Now",
    description: "Retford Now is an independent guide to Retford, written and run by a Retford resident.",
    intro:
      "Hello. Retford Now is written and run by one person: a Retford resident who got tired of searching for things about their own town and finding thin directory pages, out-of-date listings and nothing that sounded like it had been written by anyone who actually lives here.",
    photo: "saturdayMarket",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Why I started it",
        paragraphs: [
          "Retford is a good town that doesn't shout about itself. It has one of the best traditional markets in the region, a park that has won a Green Flag every year since 2008, a canal running through the middle of it, and enough history that a Russian cannon is a fairly normal part of the scenery. Yet when friends asked me what there was to do here, or newcomers asked which council collects the bins, there wasn't one good place to send them.",
          "So I built one. The aim is simple: the guide I'd want if I were visiting Retford for the first time, or had just moved here. It's practical, specific and honest about the town's downsides as well as its charms.",
        ],
      },
      {
        heading: "How the guides are put together",
        paragraphs: [
          "I write about places I know and use, and I check the facts against primary sources rather than repeating what's on other websites. That means Bassetlaw District Council and Nottinghamshire County Council pages, the NHS service finder, National Rail, Historic England's listings, the Nottinghamshire Historic Environment Record and Bassetlaw Museum. For pubs, cafés and restaurants I check the Food Standards Agency register and CAMRA's pub database, so the businesses I name are ones that are actually trading.",
          "Every guide shows the date it was last checked and links to its sources, so you can see where the information came from. My editorial approach page explains more.",
        ],
      },
      {
        heading: "The photographs",
        paragraphs: [
          "The photos on Retford Now come from Geograph Britain and Ireland, a wonderful volunteer project that aims to photograph every square kilometre of Britain. They're taken by local and visiting photographers and shared under a Creative Commons licence. Each photo is credited where it appears, and there's a full list on the photo credits page. I'm very grateful to the contributors.",
        ],
      },
      {
        heading: "Why I stay anonymous",
        paragraphs: [
          "Retford Now is a personal project, and I'd rather it was about the town than about me. Staying anonymous also means I can write honestly about local businesses and services without it becoming personal. It doesn't mean the site is unaccountable: if something's wrong, tell me and I'll fix it.",
        ],
      },
      {
        heading: "Independence and advertising",
        paragraphs: [
          "Retford Now isn't connected to Bassetlaw District Council, Nottinghamshire County Council, the Charter Trustees or any business in the town. Nobody pays to be included and nobody can pay for a better write-up.",
          "The site shows adverts through Google AdSense to help cover hosting, the domain and the time it takes to keep the guides up to date. Adverts are chosen by Google, not by me, and an advert appearing on a page doesn't mean I recommend it. See the advertising policy for details.",
        ],
      },
      {
        heading: "Get in touch",
        paragraphs: [
          `Spotted something out of date? Know a place I've missed? I'd genuinely like to hear from you. Email ${CONTACT_EMAIL}, and if you're reporting a correction, include the page and, if possible, a source.`,
        ],
      },
    ],
  },
  {
    slug: "contact",
    title: "Contact Retford Now",
    description: "How to contact Retford Now with corrections, suggestions and other enquiries.",
    intro: "The best way to reach me is by email. I read everything and reply to most messages within a few days.",
    photo: "queenStreet",
    contactEmail: CONTACT_EMAIL,
    updated: "2026-12-08",
    sections: [
      {
        heading: "What to get in touch about",
        list: [
          "Corrections: anything out of date or wrong. Please include the page address and, if you can, a source such as an official website.",
          "Suggestions: places, businesses, walks or history that deserve a mention.",
          "Business owners: if your business is listed and something has changed (you've moved, closed or changed your hours), let me know and I'll update it. There's no charge for inclusion or changes.",
          "Photo credits: if you're a photographer whose work appears on the site and you'd like the credit changed.",
          "Privacy questions about this website.",
        ],
      },
      {
        heading: "What I can't help with",
        paragraphs: [
          "Retford Now isn't a council, emergency or advice service. I can't deal with complaints about council services, bins or roads, so please contact Bassetlaw District Council (01909 533533) or Nottinghamshire County Council (0300 500 80 80) directly. In an emergency, call 999. For urgent medical help, use NHS 111.",
          "Please don't send personal medical, financial or other sensitive information by email.",
        ],
      },
      {
        heading: "Advertising enquiries",
        paragraphs: [
          "Retford Now doesn't sell sponsored articles or paid listings. Adverts on the site are served by Google AdSense.",
        ],
      },
    ],
  },
  {
    slug: "editorial-policy",
    title: "Editorial approach",
    description: "How Retford Now researches, checks, updates and corrects its guides.",
    intro:
      "Useful local information depends on getting the details right and being honest about what can change. Here's how I approach that.",
    photo: "stSwithunsWindow",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Sources",
        paragraphs: [
          "Facts on Retford Now are checked against primary and authoritative sources wherever possible:",
        ],
        list: [
          "Bassetlaw District Council and Nottinghamshire County Council for services, parking, markets, parks and bins.",
          "The NHS service finder and NHS trusts for healthcare.",
          "National Rail, train operators and the county council's bus station information for transport.",
          "Historic England's National Heritage List, the Nottinghamshire Historic Environment Record and Bassetlaw Museum for history and buildings.",
          "The Food Standards Agency register and CAMRA's pub database for food and drink businesses.",
          "Organisations' own websites, such as Nottinghamshire Wildlife Trust, the Chesterfield Canal Trust and Inspire.",
        ],
        paragraphs: [
          "Each guide lists its main sources at the bottom. Where historical sources disagree, for example on dates, I say so rather than pick one silently.",
        ],
      },
      {
        heading: "Dates and updates",
        paragraphs: [
          "Every guide shows when it was last checked. I review the practical guides, such as opening times, transport and bins, regularly, and update history guides when better sources turn up. Opening hours, prices and timetables change, so for anything time-critical I link to the organisation that runs it and recommend checking there on the day.",
        ],
      },
      {
        heading: "Independence",
        paragraphs: [
          "No business pays to be included, and inclusion isn't an endorsement. I don't accept payment, free meals or gifts in exchange for coverage. Advertising is served automatically by Google and has no influence on what I write.",
        ],
      },
      {
        heading: "Corrections",
        paragraphs: [
          `If you find a mistake, email ${CONTACT_EMAIL} with the page address and, ideally, a source. I'll check it and correct the page, and I'll update the \"last checked\" date when I do.`,
        ],
      },
      {
        heading: "Not professional advice",
        paragraphs: [
          "Guides about healthcare, schools, flooding, housing and similar topics are general information to help you find your way to the right service. They're not medical, legal, financial or property advice.",
        ],
      },
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy policy",
    description: "How Retford Now and its advertising and hosting partners handle personal data and cookies.",
    intro:
      "This policy explains what personal data is processed when you visit retfordnow.com, who processes it and what choices you have. Retford Now has no user accounts, comments, contact forms or newsletter, and I don't collect personal data directly unless you choose to email me.",
    photo: "trinityHospital",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Who is responsible",
        paragraphs: [
          `Retford Now is an independent website run by a private individual in Retford, Nottinghamshire, who is the data controller for any personal data processed by the site itself. Contact: ${CONTACT_EMAIL}.`,
        ],
      },
      {
        heading: "Advertising: Google AdSense",
        paragraphs: [
          "This site uses Google AdSense to show adverts. Google and its partners, as third-party vendors, use cookies and similar technologies to serve adverts based on your previous visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve adverts to you based on your visits to this site and/or other sites on the internet.",
          "Google may collect and process information such as your IP address, device and browser information, approximate location and the pages you view, in order to deliver, measure and personalise adverts and to prevent fraud.",
          "Visitors in the UK, the European Economic Area and Switzerland are shown a consent message, provided through Google's consent management platform, before personalised advertising cookies are used. You can change your choices at any time using the privacy and cookie settings link that appears on the site.",
        ],
        list: [
          "You can opt out of personalised advertising through Google's Ads Settings (adssettings.google.com).",
          "You can opt out of some third-party vendors' use of cookies for personalised advertising at aboutads.info or youronlinechoices.eu.",
          "Read how Google uses information from sites that use its services at policies.google.com/technologies/partner-sites.",
        ],
      },
      {
        heading: "Fonts",
        paragraphs: [
          "The site loads typefaces from Google Fonts. When your browser requests them, Google receives technical information such as your IP address. Google states that it doesn't use Google Fonts requests to build advertising profiles.",
        ],
      },
      {
        heading: "Hosting",
        paragraphs: [
          "Retford Now is hosted on GitHub Pages. GitHub may record technical data such as IP addresses in server logs to deliver and secure the service. See GitHub's privacy statement for details.",
        ],
      },
      {
        heading: "If you email me",
        paragraphs: [
          "If you email Retford Now, I'll use your email address and message only to reply and, where relevant, to correct the site. I won't share it or add you to any mailing list. I delete correspondence when it's no longer needed, normally within 12 months.",
        ],
      },
      {
        heading: "Legal basis",
        paragraphs: [
          "Personalised advertising cookies are used on the basis of your consent where the law requires it. Replying to emails is based on legitimate interests in responding to enquiries and keeping the site accurate.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          "Under UK data protection law you have rights to access, correct, delete, restrict or object to the processing of your personal data, and to withdraw consent at any time. For data held by Google, use Google's own tools and contact routes. For anything else, email me. If you're unhappy with how your data has been handled, you can complain to the Information Commissioner's Office (ico.org.uk).",
        ],
      },
      {
        heading: "External links",
        paragraphs: [
          "Guides link to other websites, such as councils, the NHS and businesses. Those sites have their own privacy policies, which apply once you leave Retford Now.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          "This policy may be updated, for example if the site's advertising or hosting changes. The date at the top shows when it was last revised.",
        ],
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie policy",
    description: "Which cookies Retford Now and its partners use, and how to control them.",
    intro: "Cookies are small text files stored by your browser. Retford Now itself doesn't set any cookies, but third-party services used on the site do.",
    photo: "stationForecourt",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Advertising cookies (Google AdSense)",
        paragraphs: [
          "Google and its advertising partners use cookies and similar technologies, such as local storage and device identifiers, to show adverts, limit how often you see the same advert, measure performance, detect fraud and, where you have consented, personalise adverts based on your browsing.",
          "In the UK, EEA and Switzerland, a consent message lets you accept or reject these cookies before personalised advertising is used. If you reject them, Google may still show non-personalised adverts, which use limited cookies for frequency capping, aggregated reporting and fraud prevention.",
        ],
      },
      {
        heading: "Consent and preferences",
        paragraphs: [
          "Google's consent message stores your choice in a cookie so you aren't asked on every page. You can reopen your choices through the privacy settings link shown on the site.",
        ],
      },
      {
        heading: "Controlling cookies",
        list: [
          "Manage personalised ads at adssettings.google.com.",
          "Opt out of interest-based advertising from participating companies at youronlinechoices.eu or aboutads.info.",
          "Block or delete cookies in your browser settings. Blocking all cookies may affect how some websites work.",
        ],
      },
      {
        heading: "Other third-party requests",
        paragraphs: [
          "The site loads fonts from Google Fonts and is hosted on GitHub Pages. These services receive technical request data, such as your IP address, but don't set cookies through this site.",
        ],
      },
    ],
  },
  {
    slug: "advertising-policy",
    title: "Advertising policy",
    description: "How advertising works on Retford Now, and how it's kept separate from editorial content.",
    intro: "Retford Now is free to read and is funded by advertising served through Google AdSense.",
    photo: "carolgate",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "Adverts are selected and served automatically by Google and its partners. I don't choose individual advertisers, and an advert appearing on a page isn't a recommendation.",
          "Adverts are labelled and placed separately from the guides. I won't design pages to make adverts look like content or encourage accidental clicks.",
          "Editorial content is never paid for. Businesses can't pay to be included in a guide or for a better description, and I don't publish sponsored articles.",
          "If I ever introduce affiliate links or sponsorship, they'll be clearly labelled where they appear and explained on this page.",
          "If you see an advert that seems misleading or inappropriate, email me with the page address and a description, and I can block that advertiser or category.",
          "For information about advertising cookies, see the privacy and cookie policies.",
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms of use",
    description: "Terms for using Retford Now.",
    intro: "By using retfordnow.com you agree to these terms. They're written to be read, not to trip anyone up.",
    photo: "hongKongHouse",
    updated: "2026-12-08",
    sections: [
      {
        heading: "General information only",
        paragraphs: [
          "Retford Now provides general information about Retford. I take care to keep it accurate, but details such as opening hours, prices, timetables and services change. Check anything important with the organisation concerned before relying on it. Nothing on the site is professional, medical, legal, financial or property advice.",
        ],
      },
      {
        heading: "Copyright",
        paragraphs: [
          "The text and design of Retford Now are the site operator's copyright. You're welcome to link to any page and to quote short extracts with a link back. Please don't copy whole guides or substantial parts of them.",
          "Photographs are not the site operator's copyright. Each is by the credited Geograph contributor and licensed under Creative Commons Attribution-ShareAlike 2.0. You may reuse them under the terms of that licence, crediting the photographer as shown.",
        ],
      },
      {
        heading: "Links to other websites",
        paragraphs: [
          "Links to other websites are provided for convenience. I'm not responsible for their content, availability or privacy practices.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "Adverts are provided by Google and its partners. Any dealings you have with advertisers are between you and them.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "To the extent permitted by law, the site operator isn't liable for any loss arising from reliance on information on the site. Nothing in these terms limits liability that can't be limited under the law of England and Wales.",
        ],
      },
      {
        heading: "Law",
        paragraphs: [
          "These terms are governed by the law of England and Wales.",
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    description: "Important limits on the information published by Retford Now.",
    intro: "Retford Now is an independent guide. It isn't an official council, NHS, transport or emergency-service website.",
    photo: "sloswickesHospital",
    updated: "2026-12-08",
    sections: [
      {
        paragraphs: [
          "Information is checked carefully when each guide is written or updated, and every guide shows its last-checked date. But businesses open and close, and timetables, opening hours, prices and services change. Always confirm important details with the venue, operator or authority before travelling, spending money or making a decision.",
          "Health, school, housing, flood and council-service guides are general signposting, not professional advice.",
          "Do not use this website to seek emergency help. Call 999 in an emergency, or NHS 111 for urgent medical advice that isn't life-threatening.",
          "Mentioning a business isn't an endorsement, and leaving one out isn't a criticism. I simply haven't covered everything.",
          "External links are provided for convenience. I don't control those websites.",
        ],
      },
    ],
  },
  {
    slug: "photo-credits",
    title: "Photo credits",
    description: "Credits and licences for every photograph used on Retford Now.",
    intro:
      "All photographs on Retford Now come from Geograph Britain and Ireland and are used unmodified under the Creative Commons Attribution-ShareAlike 2.0 licence. Thank you to every photographer listed below.",
    photo: "kingsParkFootbridge",
    showPhotoCredits: true,
    updated: "2026-12-08",
    sections: [],
  },
];
