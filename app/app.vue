<script setup lang="ts">
import { SITE_URL, ORG_ID, SITE_ID, EMAIL, GITHUB, DESCRIPTION } from "~~/content/site";
import { hams } from "~~/content/products";

const route = useRoute();
const canonicalUrl = computed(() => new URL(route.path, SITE_URL).toString());

useHead(() => ({
  htmlAttrs: { lang: "en-IN" },
  titleTemplate: (title?: string) => (title ? `${title} · WUSLA` : "WUSLA · Software studio in Kerala, India"),
  link: [
    { rel: "canonical", href: canonicalUrl.value },
    { rel: "preload", href: "/fonts/cabinet-800.woff2", as: "font", type: "font/woff2", crossorigin: "" },
    { rel: "preload", href: "/fonts/cabinet-400.woff2", as: "font", type: "font/woff2", crossorigin: "" },
  ],
  meta: [{ name: "google-site-verification", content: "google2a791643ace2a52e" }],
}));

/* The organisation and website, once, with stable @ids. Every page's own
   schema (services, case studies, Hams, FAQs) points back at these. */
useSchema([
  {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "WUSLA",
    alternateName: "WUSLA Software",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/assets/wusla_square.png`,
    image: `${SITE_URL}/og/default.png`,
    description: DESCRIPTION,
    email: EMAIL,
    address: { "@type": "PostalAddress", addressRegion: "Kerala", addressCountry: "IN" },
    areaServed: "Worldwide",
    knowsLanguage: ["en", "ml"],
    knowsAbout: ["Web application development", "Mobile app development", "Desktop software", "Business websites", "Product design", "Voice typing"],
    owns: { "@id": hams.id },
    contactPoint: { "@type": "ContactPoint", email: EMAIL, contactType: "sales", availableLanguage: ["English", "Malayalam"] },
    sameAs: [GITHUB],
  },
  {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: `${SITE_URL}/`,
    name: "WUSLA",
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  },
]);

useSeoMeta({
  ogUrl: () => canonicalUrl.value,
  ogSiteName: "WUSLA",
  ogType: "website",
  ogLocale: "en_IN",
  robots: "index, follow, max-image-preview:large",
});
</script>

<template>
  <NuxtLoadingIndicator color="#8EE3B1" />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
