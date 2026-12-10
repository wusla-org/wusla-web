<script setup lang="ts">
import HomeHero from "~/components/home/HomeHero.vue";
import HomeStart from "~/components/home/HomeStart.vue";
import HomeHams from "~/components/home/HomeHams.vue";
import HomeWork from "~/components/home/HomeWork.vue";
import { siteFaqs } from "~~/content/faq";
import { DESCRIPTION } from "~~/content/site";


usePageSeo({
  title: "WUSLA · Software studio in Kerala, India",
  absoluteTitle: true,
  description: "WUSLA is an independent software studio in Kerala, India, building web, mobile and desktop software, and Hams, a free voice-typing app for Mac.",
});
useSchema([{ "@type": "WebPage", "@id": "https://wusla.co/#home", url: "https://wusla.co/", name: "WUSLA", description: DESCRIPTION, isPartOf: { "@id": "https://wusla.co/#site" }, about: { "@id": "https://wusla.co/#org" } }]);
</script>

<template>
  <div>
    <HomeHero />
    <HomeStart />
    <HomeHams />
    <HomeWork />

    <section class="ch c-ink" aria-labelledby="sv-h">
      <div class="g">
        <div class="sv-h rv">
          <h2 id="sv-h" class="h2-s">What we build.</h2>
          <p>Five kinds of software, one team from the first decision to the release.</p>
          <p style="margin-top: 20px"><NuxtLink class="tl" to="/services">All services</NuxtLink></p>
        </div>
        <ServiceTiles />
      </div>
    </section>

    <section class="ch c-paper2" aria-labelledby="pr-h">
      <div class="g">
        <h2 id="pr-h" class="h2 pr-h rv">How the work moves.</h2>
        <p class="lead pr-p rv">Four stages, each ending in something you can hold. You can stop after any of them and keep what was made.</p>
        <ProcessAccordion class="rv" />
      </div>
    </section>

    <section class="ch c-em" aria-labelledby="sd-h">
      <div class="g">
        <StudioClock class="sd-clock rv" />
        <div class="sd-t rv">
          <h2 id="sd-h" class="h2-s">Made in Kerala.</h2>
          <p>A small, independent studio. The people who talk to you are the people who build your software.</p>
          <ul class="facts">
            <li>Based in Kerala, India</li>
            <li>We work in English and Malayalam</li>
            <li>Your code and designs are yours</li>
            <li>Open source at <NuxtLink to="/open-source">github.com/wusla-org</NuxtLink></li>
          </ul>
        </div>
      </div>
    </section>

    <FaqSection :faqs="siteFaqs" />
    <ContactBand />
  </div>
</template>
