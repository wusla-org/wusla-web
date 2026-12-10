<script setup lang="ts">
import { services } from "~~/content/services";


usePageSeo({
  title: "Services",
  description: "WUSLA designs and builds web applications, mobile apps, business websites, desktop software and product designs, from Kerala, India.",
});
useSchema([{
  "@type": "ItemList",
  name: "Services by WUSLA",
  itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/services/${s.slug}`), name: s.name })),
}]);
</script>

<template>
  <div>
    <PageHead
      chapter="c-ink"
      title="What we build."
      lead="Five kinds of software, one team from the first decision to the release. Each starts the same way: with what you have today."
      :crumbs="[{ name: 'Home', to: '/' }, { name: 'Services', to: '/services' }]"
    />
    <section class="ch c-ink" style="padding-top: 0" aria-label="Services">
      <div class="g">
        <ServiceTiles style="grid-column: 1 / -1" />
      </div>
    </section>
    <section class="ch c-paper" aria-labelledby="list-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="list-h" class="h2-s">Pick the closest.</h2>
          <p>Most projects cross two or three of these. One team covers all of them.</p>
        </div>
        <div class="split-b">
          <NuxtLink v-for="s in services" :key="s.slug" :to="`/services/${s.slug}`" class="big-link">{{ s.name }}<small>{{ s.short }}</small></NuxtLink>
        </div>
      </div>
    </section>
    <section class="ch c-paper2" aria-labelledby="pr-h">
      <div class="g">
        <h2 id="pr-h" class="h2 pr-h rv">How the work moves.</h2>
        <p class="lead pr-p rv">Every stage ends in something you keep. Stop after any of them.</p>
        <ProcessAccordion class="rv" />
      </div>
    </section>
    <ContactBand />
  </div>
</template>
