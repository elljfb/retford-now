import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Pages that were merged into broader guides. Static redirects keep any
// already-indexed URLs working and point search engines to the new page.
const redirects = {
  "/explore/attractions": "/explore/things-to-do/",
  "/living/cost-of-living": "/living/living-in-retford/",
  "/living/retford-for-families": "/explore/family-days-out/",
  "/living/gp-surgeries": "/living/healthcare/",
  "/living/hospitals": "/living/healthcare/",
  "/living/parks-and-playgrounds": "/explore/parks-and-green-spaces/",
  "/living/public-services": "/information/council-services/",
  "/visit/how-to-get-to-retford": "/visit/getting-to-retford/",
  "/visit/trains": "/visit/getting-to-retford/",
  "/visit/buses": "/visit/getting-to-retford/",
  "/visit/public-toilets": "/visit/accessible-retford/",
  "/visit/visitor-guide": "/visit/day-out-in-retford/",
  "/town-guide/independent-shops": "/town-guide/shops/",
  "/town-guide/shopping-in-retford": "/town-guide/shops/",
  "/town-guide/takeaways": "/town-guide/restaurants/",
  "/town-guide/chinese-takeaways": "/town-guide/restaurants/",
  "/town-guide/markets": "/visit/retford-market/",
  "/town-guide/local-services": "/information/council-services/",
  "/history/historic-streets": "/history/heritage-trail/",
  "/information/emergency-services": "/information/contact-numbers/",
  "/information/defibrillator-locations": "/information/contact-numbers/",
  "/information/useful-local-links": "/information/council-services/",
  "/information/transport-links": "/visit/getting-to-retford/",
  "/information/parking-information": "/visit/car-parking/",
  "/information/community-centres": "/living/community-groups/",
};

export default defineConfig({
  site: "https://retfordnow.com",
  output: "static",
  trailingSlash: "always",
  redirects,
  integrations: [
    sitemap({
      filter: (page) => !Object.keys(redirects).some((from) => page.endsWith(`${from}/`)) && !page.endsWith("/404/"),
    }),
  ],
});
