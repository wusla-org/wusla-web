import { work } from "./content/work";
import { services } from "./content/services";
import { CHECKED } from "./content/site";

const pages = [
  "/", "/products/hams", "/work", "/services", "/studio", "/start", "/open-source",
  ...work.map(w => `/work/${w.slug}`),
  ...services.map(s => `/services/${s.slug}`),
];

export default defineNuxtConfig({
  compatibilityDate: "2026-09-05",
  devtools: { enabled: false },

  modules: ["@nuxtjs/sitemap", "@nuxtjs/robots", "@nuxt/eslint"],

  app: {
    head: {
      link: [{ rel: "icon", type: "image/png", href: "/assets/wusla_square.png" }],
      meta: [{ name: "theme-color", content: "#0A3B2A" }],
    },
  },

  // The whole design system lives in this one file. Fonts are self-hosted in public/fonts.
  css: ["~/assets/css/main.css"],

  site: {
    url: "https://wusla.co",
    name: "WUSLA",
  },

  sitemap: {
    // Dynamic routes can't be discovered by scanning files; list them from the content.
    urls: () => pages.map(loc => ({ loc, lastmod: CHECKED })),
    exclude: ["/start"],
  },

  robots: {
    groups: [
      { userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"], allow: ["/"] },
    ],
  },

  nitro: {
    preset: "cloudflare_module",
    prerender: {
      // Every page is listed here, so crawling isn't needed (and used to
      // render dynamic routes twice and overwrite them).
      crawlLinks: false,
      routes: [...pages, "/llms.txt", "/llms-full.txt", "/sitemap.xml", "/robots.txt"],
      failOnError: true,
    },
  },

  routeRules: {
    ...Object.fromEntries(pages.map(p => [p, { prerender: true }])),
    // Old addresses, kept working for links and search results.
    "/portfolio": { redirect: { to: "/work", statusCode: 301 } },
    "/portfolio/**": { redirect: { to: "/work/**", statusCode: 301 } },
    "/capabilities": { redirect: { to: "/services", statusCode: 301 } },
    "/company": { redirect: { to: "/studio", statusCode: 301 } },
    "/applications": { redirect: { to: "/products/hams", statusCode: 301 } },
    "/projects": { redirect: { to: "/open-source", statusCode: 301 } },
    "/api/contact": { headers: { "Cache-Control": "no-store" } },
  },

  future: {
    compatibilityVersion: 4,
  },
});
