<script setup lang="ts">
import { principles } from "~~/content/studio";
import { hams } from "~~/content/products";
import { DESCRIPTION } from "~~/content/site";

usePageSeo({
  title: "About WUSLA, a software studio in Kerala",
  description: DESCRIPTION,
});
useSchema([{ "@type": "AboutPage", "@id": abs("/studio"), url: abs("/studio"), name: "About WUSLA", about: orgRef, isPartOf: { "@id": "https://wusla.co/#site" } }]);
</script>

<template>
  <div>
    <PageHead
      chapter="c-em"
      title="A small studio in Kerala."
      lead="WUSLA is an independent software studio in Kerala, India. We make products of our own, and we design and build software for companies that need it done well."
      :crumbs="[{ name: 'Home', to: '/' }, { name: 'Studio', to: '/studio' }]"
    >
      <div class="full g" style="margin-top: clamp(48px, 7vw, 96px)">
        <StudioClock class="sd-clock" />
        <div class="sd-t">
          <ul class="facts" style="margin: 0">
            <li>Based in Kerala, India</li>
            <li>We work in English and Malayalam</li>
            <li>Your code and designs are yours</li>
            <li>Remote work with companies anywhere</li>
          </ul>
        </div>
      </div>
    </PageHead>

    <section class="ch c-hams" aria-labelledby="own-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="own-h" class="h2-s">We ship our own.</h2>
          <p>{{ hams.oneLine }}</p>
          <p style="margin-top: 24px"><NuxtLink class="btn" to="/products/hams">Meet Hams <span class="ar" aria-hidden="true">→</span></NuxtLink></p>
        </div>
        <div class="split-b rv"><HamsDemo /></div>
      </div>
    </section>

    <section class="ch c-paper" aria-labelledby="pr-h">
      <div class="g">
        <div class="split-h rv"><h2 id="pr-h" class="h2-s">How we work.</h2><p>Four habits we keep, on our own products and on yours.</p></div>
        <ul class="split-b rows">
          <li v-for="p in principles" :key="p.title" class="rv"><h3>{{ p.title }}</h3><p>{{ p.copy }}</p></li>
        </ul>
      </div>
    </section>

    <section class="ch c-paper2" aria-labelledby="steps-h">
      <div class="g">
        <h2 id="steps-h" class="h2 pr-h rv">How the work moves.</h2>
        <p class="lead pr-p rv">Four stages, each ending in something you can hold.</p>
        <ProcessAccordion class="rv" />
      </div>
    </section>

    <section class="ch c-ink ch-tight" aria-labelledby="next-h">
      <div class="g">
        <h2 id="next-h" class="h2-s full" style="margin-bottom: 32px">Meet us through the work.</h2>
        <div class="full">
          <NuxtLink to="/work" class="big-link">Client work<small>Four projects, real addresses</small></NuxtLink>
          <NuxtLink to="/services" class="big-link">Services<small>Five kinds of software</small></NuxtLink>
          <NuxtLink to="/open-source" class="big-link">Open source<small>github.com/wusla-org</small></NuxtLink>
        </div>
      </div>
    </section>
    <ContactBand />
  </div>
</template>
