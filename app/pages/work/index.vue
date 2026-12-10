<script setup lang="ts">
import { work, host } from "~~/content/work";


usePageSeo({
  title: "Work",
  description: "Client work by WUSLA, each at its real address: BeWingo India, Muzari Exports, WAFY Sports and PG Campus Kalikav.",
});
useSchema([{
  "@type": "CollectionPage",
  "@id": abs("/work"),
  url: abs("/work"),
  name: "Work by WUSLA",
  isPartOf: { "@id": "https://wusla.co/#site" },
  hasPart: work.map(w => ({ "@id": abs(`/work/${w.slug}#work`) })),
}]);
</script>

<template>
  <div>
    <PageHead
      title="Client work you can open."
      lead="Four projects, each at its real address. Three are live; one is archived, and we say so."
      :crumbs="[{ name: 'Home', to: '/' }, { name: 'Work', to: '/work' }]"
    />
    <section class="ch c-paper" style="padding-top: 0" aria-label="Projects">
      <div class="g" style="row-gap: 72px">
        <article v-for="(w, i) in work" :key="w.slug" class="full g rv" style="row-gap: 24px; margin: 0">
          <NuxtLink :to="`/work/${w.slug}`" :style="{ gridColumn: i % 2 ? '6 / 13' : '1 / 8' }" class="wk-art" :aria-label="`${w.name} case study`">
            <BrowserFrame :url="w.url" :name="w.name" :image="w.image" :eager="i === 0" />
          </NuxtLink>
          <div :style="{ gridColumn: i % 2 ? '1 / 6' : '8 / 13', gridRow: 1, alignSelf: 'end' }" class="wk-txt">
            <div class="wk-meta" style="margin: 0 0 14px"><span :class="['tag', { off: !w.live }]">{{ w.status }}</span><span>{{ w.category }}</span></div>
            <h2 class="h2-s"><NuxtLink :to="`/work/${w.slug}`" style="text-decoration: none">{{ w.name }}</NuxtLink></h2>
            <p style="margin-top: 14px">{{ w.description }}</p>
            <p class="small soft" style="margin-top: 14px">{{ w.stack.join(", ") }} · {{ host(w.url) }}</p>
            <p style="margin-top: 20px"><NuxtLink class="tl" :to="`/work/${w.slug}`">Read the case study</NuxtLink></p>
          </div>
        </article>
      </div>
    </section>
    <ContactBand title="Your project could be next." />
  </div>
</template>

<style scoped>
@media (max-width: 900px) {
  .wk-art, .wk-txt { grid-column: 1 / -1 !important; grid-row: auto !important; }
}
</style>
