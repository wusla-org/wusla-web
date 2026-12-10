<script setup lang="ts">
import { startingPoints } from "~~/content/studio";
import { findWork } from "~~/content/work";

const key = ref<string>(startingPoints[0].key);
const p = computed(() => startingPoints.find(s => s.key === key.value)!);
const w = computed(() => (p.value.work ? findWork(p.value.work) : undefined));

const seg = ref<HTMLElement | null>(null);
const plan = ref<HTMLElement | null>(null);
const ind = reactive({ w: 0, h: 0, x: 0, y: 0, ready: false });
let ro: ResizeObserver | undefined;

function place() {
  const b = seg.value?.querySelector<HTMLElement>('[aria-pressed="true"]');
  if (!b || !b.offsetWidth) return;
  Object.assign(ind, { w: b.offsetWidth, h: b.offsetHeight, x: b.offsetLeft, y: b.offsetTop, ready: true });
}

function pick(k: string) {
  if (k === key.value) return;
  key.value = k;
  nextTick(() => {
    place();
    if (plan.value && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      plan.value.classList.remove("swap");
      void plan.value.offsetWidth;
      plan.value.classList.add("swap");
    }
  });
}

function onKey(e: KeyboardEvent) {
  if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
  const buttons = [...(seg.value?.querySelectorAll("button") ?? [])];
  const focused = buttons.indexOf(e.target as HTMLButtonElement);
  const i = focused >= 0 ? focused : startingPoints.findIndex(s => s.key === key.value);
  const n = (i + (e.key === "ArrowRight" ? 1 : -1) + startingPoints.length) % startingPoints.length;
  pick(startingPoints[n]!.key);
  nextTick(() => seg.value?.querySelectorAll("button")[n]?.focus());
}

onMounted(() => {
  place();
  ro = new ResizeObserver(place);
  if (seg.value) ro.observe(seg.value);
});
onBeforeUnmount(() => ro?.disconnect());
</script>

<template>
  <section class="ch c-paper" aria-labelledby="start-h">
    <div class="g">
      <div class="ctl-h rv">
        <h2 id="start-h" class="h2">Start from your <span class="word">{{ p.word }}</span></h2>
        <p class="lead">Pick what you have today. We'll show you where the work begins and what you get from it.</p>
      </div>
      <div ref="seg" class="seg" role="group" aria-label="What do you have today?" @keydown="onKey">
        <span
          class="seg-ind"
          aria-hidden="true"
          :style="{ width: `${ind.w}px`, height: `${ind.h}px`, transform: `translate(${ind.x}px, ${ind.y}px)`, opacity: ind.ready ? 1 : 0 }"
        />
        <button v-for="s in startingPoints" :key="s.key" type="button" :aria-pressed="key === s.key" :style="!ind.ready && key === s.key ? { background: 'var(--em)' } : undefined" @click="pick(s.key)">{{ s.label }}</button>
      </div>
      <div ref="plan" class="plan" aria-live="polite">
        <div><h3>{{ p.title }}</h3><p class="soft">{{ p.copy }}</p></div>
        <div><h3>What you get</h3><ul class="arrows"><li v-for="o in p.outputs" :key="o">{{ o }}</li></ul></div>
        <div>
          <h3>Closest real work</h3>
          <p v-if="w"><NuxtLink class="tl" :to="`/work/${w.slug}`">{{ w.name }}</NuxtLink>. {{ w.summary }}</p>
          <p v-else>We'll walk you through comparable work on a call.</p>
          <p style="margin-top: 18px"><NuxtLink class="btn" :to="`/start?stage=${p.key}`">Start with this <span class="ar" aria-hidden="true">→</span></NuxtLink></p>
        </div>
      </div>
    </div>
  </section>
</template>
