<script setup lang="ts">
import { work, host } from "~~/content/work";

const cur = ref(0);
const animate = ref(false);
const w = computed(() => work[cur.value]!);

function show(i: number) {
  if (i === cur.value) return;
  cur.value = i;
  /* The frame is keyed by index, so it remounts and the class replays its animation. */
  animate.value = !matchMedia("(prefers-reduced-motion: reduce)").matches;
}
</script>

<template>
  <section class="ch c-paper" aria-labelledby="work-h">
    <div class="g">
      <div class="wk-h rv">
        <h2 id="work-h" class="h2">Client work you can open.</h2>
        <p class="lead">Four projects, each at its real address. One is archived, and we say so.</p>
      </div>
      <ul class="wk-list">
        <li v-for="(p, i) in work" :key="p.slug" :class="{ on: cur === i }" @mouseenter="show(i)" @focusin="show(i)">
          <NuxtLink class="wk-name" :to="`/work/${p.slug}`">{{ p.name }}</NuxtLink>
          <div class="wk-meta">
            <span :class="['tag', { off: !p.live }]">{{ p.status }}</span><span>{{ p.category }}</span><span>{{ host(p.url) }}</span>
          </div>
          <p>{{ p.summary }}</p>
          <div class="wk-shot"><BrowserFrame :url="p.url" :name="p.name" :image="p.image" /></div>
        </li>
      </ul>
      <div class="wk-stage" aria-hidden="true">
        <div :key="cur" :class="['wk-frame', { in: animate }]"><BrowserFrame :url="w.url" :name="w.name" :image="w.image" /></div>
        <div class="wk-cap small">
          <span>{{ w.stack.join(", ") }}</span>
          <a v-if="w.live" class="tl" :href="w.url" target="_blank" rel="noopener" tabindex="-1">Open {{ host(w.url) }}</a>
        </div>
      </div>
    </div>
  </section>
</template>
