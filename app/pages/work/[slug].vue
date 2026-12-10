<script setup lang="ts">
import { work, findWork, host } from "~~/content/work";
import { findService } from "~~/content/services";
import { CHECKED_LABEL } from "~~/content/site";


const route = useRoute();
const p = findWork(String(route.params.slug));
if (!p) throw createError({ statusCode: 404, statusMessage: "Project not found", fatal: true });
const service = findService(p.service)!;
const others = work.filter(w => w.slug !== p.slug);
const path = `/work/${p.slug}`;

usePageSeo({
  title: `${p.name}: ${p.category.split(" · ")[0]!.toLowerCase()}`,
  description: `${p.description} Built by WUSLA, a software studio in Kerala, India.`,
  image: p.image ? `/og/work-${p.slug}.png` : undefined,
});
useSchema([{
  "@type": "CreativeWork",
  "@id": abs(`${path}#work`),
  name: p.name,
  description: p.description,
  url: abs(path),
  image: p.image ? abs(p.image) : undefined,
  creator: orgRef,
  about: service.name,
  keywords: p.stack.join(", "),
  ...(p.live ? { sameAs: p.url } : {}),
}]);
</script>

<template>
  <div>
    <PageHead :title="p!.name" :lead="p!.summary" :crumbs="[{ name: 'Home', to: '/' }, { name: 'Work', to: '/work' }, { name: p!.name, to: path }]">
      <template #acts>
        <a v-if="p!.live" class="btn" :href="p!.url" target="_blank" rel="noopener">Open {{ host(p!.url) }} <span class="ar" aria-hidden="true">↗</span></a>
        <span :class="['tag', { off: !p!.live }]">{{ p!.status }}{{ p!.live ? ` as of ${CHECKED_LABEL}` : "" }}</span>
      </template>
      <div class="shot-wide zm" style="margin-top: clamp(40px, 6vw, 80px)">
        <BrowserFrame :url="p!.url" :name="p!.name" :image="p!.image" eager />
      </div>
    </PageHead>

    <section class="ch c-paper2" aria-labelledby="glance-h">
      <div class="g">
        <div class="split-h"><h2 id="glance-h" class="h2-s">At a glance.</h2></div>
        <dl class="split-b facts-tbl">
          <div><dt>Project</dt><dd>{{ p!.description }}</dd></div>
          <div><dt>Kind of work</dt><dd><NuxtLink :to="`/services/${service.slug}`">{{ service.name }}</NuxtLink></dd></div>
          <div><dt>Built with</dt><dd>{{ p!.stack.join(", ") }}</dd></div>
          <div><dt>Address</dt><dd><a v-if="p!.live" :href="p!.url" target="_blank" rel="noopener">{{ host(p!.url) }}</a><template v-else>{{ host(p!.url) }} (offline)</template></dd></div>
          <div><dt>Focus</dt><dd>{{ p!.focus.join(", ") }}</dd></div>
          <div><dt>Status</dt><dd>{{ p!.status }}, checked {{ CHECKED_LABEL }}</dd></div>
        </dl>
      </div>
    </section>

    <section class="ch c-paper" aria-label="The project">
      <div class="g">
        <div v-for="s in p!.story" :key="s.title" class="full g rv" style="margin: 0 0 56px">
          <h2 class="split-h h2-s">{{ s.title }}</h2>
          <p class="split-b lead" style="max-width: 40ch">{{ s.copy }}</p>
        </div>
      </div>
    </section>

    <section class="ch c-ink ch-tight" aria-labelledby="more-h">
      <div class="g">
        <h2 id="more-h" class="h2-s full" style="margin-bottom: 32px">More work.</h2>
        <div class="full">
          <NuxtLink v-for="o in others" :key="o.slug" :to="`/work/${o.slug}`" class="big-link">{{ o.name }}<small>{{ o.category }}</small></NuxtLink>
        </div>
      </div>
    </section>
    <ContactBand />
  </div>
</template>
