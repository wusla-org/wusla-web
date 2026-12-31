<script setup lang="ts">
import HomeNewYear from "~/components/home/HomeNewYear.vue";
import HomeLaunch from "~/components/home/HomeLaunch.vue";
import HomeHams from "~/components/home/HomeHams.vue";
import HomeStudio from "~/components/home/HomeStudio.vue";
import HomeWork from "~/components/home/HomeWork.vue";
import HomeStart from "~/components/home/HomeStart.vue";
import { siteFaqs } from "~~/content/faq";
import { DESCRIPTION } from "~~/content/site";

const out = useLaunched();
const faqs = computed(() => siteFaqs(out.value));


usePageSeo({
  title: "WUSLA · Makers of Hams, free voice typing for Mac and Android",
  absoluteTitle: true,
  description: `${out.value ? "Hams, free voice typing for Mac and Android, is out now." : "Hams, free voice typing for Mac and Android, launches on 16 December 2026."} Made by WUSLA, an independent software studio in Kerala, India.`,
  image: "/og/launch.png",
});
useSchema([{ "@type": "WebPage", "@id": "https://wusla.co/#home", url: "https://wusla.co/", name: "WUSLA", description: DESCRIPTION, isPartOf: { "@id": "https://wusla.co/#site" }, about: { "@id": "https://wusla.co/#org" }, mentions: { "@id": "https://hams.wusla.co/#app" } }]);
</script>

<template>
  <div>
    <HomeNewYear />
    <HomeLaunch />
    <LaunchTimeline />
    <HomeHams />
    <HomeStudio />
    <HomeWork />

    <section class="ch c-ink" aria-labelledby="sv-h">
      <div class="g">
        <div class="sv-h rv">
          <h2 id="sv-h" class="h2-s">What we build for others.</h2>
          <p>Five kinds of software, one team from the first decision to the release.</p>
          <p style="margin-top: 20px"><NuxtLink class="tl" to="/services">All services</NuxtLink></p>
        </div>
        <ServiceTiles />
      </div>
    </section>

    <HomeStart />
    <FaqSection :faqs="faqs" chapter="c-paper2" />
    <ContactBand />
  </div>
</template>

