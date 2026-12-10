<script setup lang="ts">
import { services, findService } from "~~/content/services";
import { workingSteps } from "~~/content/studio";

const route = useRoute();
const s = findService(String(route.params.slug));
if (!s) throw createError({ statusCode: 404, statusMessage: "Service not found", fatal: true });
const others = services.filter(o => o.slug !== s.slug);
const path = `/services/${s.slug}`;
const dark = ["c-deep", "c-em", "c-ink"].includes(s.chapter);

usePageSeo({ title: s.title, description: s.description, image: `/og/service-${s.slug}.png` });
useSchema([{
  "@type": "Service",
  "@id": abs(`${path}#service`),
  name: s.name,
  serviceType: s.name,
  description: s.intro,
  url: abs(path),
  provider: orgRef,
  areaServed: [{ "@type": "AdministrativeArea", name: "Kerala" }, { "@type": "Country", name: "India" }, "Worldwide"],
  availableLanguage: ["English", "Malayalam"],
}]);
</script>

<template>
  <div>
    <PageHead :chapter="s!.chapter" :title="s!.h1" :lead="s!.intro" :crumbs="[{ name: 'Home', to: '/' }, { name: 'Services', to: '/services' }, { name: s!.name, to: path }]">
      <template #acts>
        <NuxtLink class="btn" :to="`/start?service=${s!.slug}`">Start a project <span class="ar" aria-hidden="true">→</span></NuxtLink>
        <NuxtLink class="tl" to="/work">See the work</NuxtLink>
      </template>
    </PageHead>

    <section :class="['ch', dark ? 'c-paper' : 'c-ink']" aria-labelledby="build-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="build-h" class="h2-s">What we build.</h2>
          <p>{{ s!.short }}</p>
        </div>
        <ul class="split-b rows">
          <li v-for="b in s!.builds" :key="b.title" class="rv"><h3>{{ b.title }}</h3><p>{{ b.copy }}</p></li>
        </ul>
      </div>
    </section>

    <section class="ch c-paper2" aria-labelledby="proof-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="proof-h" class="h2-s">Proof you can open.</h2>
          <p>Real work, at real addresses.</p>
        </div>
        <div class="split-b">
          <NuxtLink v-for="p in s!.proof" :key="p.to" :to="p.to" class="big-link">{{ p.label }}<small>{{ p.note }}</small></NuxtLink>
        </div>
      </div>
    </section>

    <section class="ch c-paper" aria-labelledby="steps-h">
      <div class="g">
        <h2 id="steps-h" class="h2-s full rv" style="margin-bottom: 40px">How a project runs.</h2>
        <div class="full steps4">
          <div v-for="w in workingSteps" :key="w.title" class="rv"><small>You keep: {{ w.output.toLowerCase() }}</small><h3>{{ w.title }}</h3><p>{{ w.copy }}</p></div>
        </div>
      </div>
    </section>

    <FaqSection :faqs="s!.faqs" chapter="c-paper2" :title="`${s!.name}: questions.`" lead="If yours isn't here, ask us." />

    <section class="ch c-ink ch-tight" aria-labelledby="other-h">
      <div class="g">
        <h2 id="other-h" class="h2-s full" style="margin-bottom: 32px">Other services.</h2>
        <div class="full">
          <NuxtLink v-for="o in others" :key="o.slug" :to="`/services/${o.slug}`" class="big-link">{{ o.name }}<small>{{ o.short }}</small></NuxtLink>
        </div>
      </div>
    </section>
    <ContactBand />
  </div>
</template>
