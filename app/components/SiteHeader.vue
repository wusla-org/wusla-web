<script setup lang="ts">
import { nav } from "~~/content/site";

/* The bar takes the colour of the chapter under it: ground, text, button, button text. */
const palette: Record<string, [string, string, string, string]> = {
  "c-deep": ["#0A3B2A", "#F4F3EC", "#8EE3B1", "#0C110E"],
  "c-em": ["#0E5138", "#F4F3EC", "#8EE3B1", "#0C110E"],
  "c-hams": ["#0F1311", "#F4F3EC", "#8EE3B1", "#08261A"],
  "c-ink": ["#0C110E", "#F4F3EC", "#8EE3B1", "#0C110E"],
  "c-ny": ["#0A0912", "#F4F3EC", "#ECEBFF", "#0A0912"],
  "c-paper": ["#F6F5F0", "#0C110E", "#0E5138", "#F4F3EC"],
  "c-paper2": ["#ECEAE2", "#0C110E", "#0E5138", "#F4F3EC"],
};

/* Before script runs, CSS picks the colour from the page's first chapter
   (see main.css, "header"); after that, scrolling repaints it. */
const route = useRoute();
const current = ref<string | null>(null);
const colors = computed(() => {
  const c = current.value ? palette[current.value] : undefined;
  return c ? { "--hb": c[0], "--hi": c[1], "--ha": c[2], "--hai": c[3] } : undefined;
});

const bar = ref<HTMLElement | null>(null);
const menuButton = ref<HTMLButtonElement | null>(null);
const open = ref(false);
let frame = 0;

function paint() {
  frame = 0;
  if (!bar.value) return;
  const y = bar.value.getBoundingClientRect().bottom;
  for (const el of document.querySelectorAll<HTMLElement>("main .ch, .ft")) {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) {
      const c = [...el.classList].find(name => name in palette) ?? (el.classList.contains("ft") ? "c-deep" : null);
      if (c) current.value = c;
      return;
    }
  }
}
const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };

function close(focus = false) {
  open.value = false;
  if (focus) menuButton.value?.focus();
}

watch(() => route.fullPath, async () => {
  open.value = false;
  current.value = null;
  await nextTick();
  setTimeout(paint, 50);
});

onMounted(() => {
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule, { passive: true });
  paint();
});
onBeforeUnmount(() => {
  removeEventListener("scroll", schedule);
  removeEventListener("resize", schedule);
  cancelAnimationFrame(frame);
});
</script>

<template>
  <header ref="bar" class="hd" :style="colors" @keydown.esc="close(true)">
    <NuxtLink to="/" class="wm" aria-label="WUSLA home" translate="no">WUSLA</NuxtLink>
    <nav aria-label="Main">
      <ul class="hd-nav">
        <li v-for="link in nav" :key="link.to"><NuxtLink :to="link.to">{{ link.label }}</NuxtLink></li>
        <li><NuxtLink to="/start">Start a project</NuxtLink></li>
      </ul>
    </nav>
    <NuxtLink to="/products/hams#get" class="btn">Get Hams</NuxtLink>
    <button ref="menuButton" class="mb" type="button" :aria-expanded="open" aria-controls="mobile-navigation" @click="open = !open">
      {{ open ? "Close" : "Menu" }}
    </button>
    <nav v-if="open" id="mobile-navigation" class="mpanel" aria-label="Mobile navigation">
      <NuxtLink v-for="link in nav" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
      <NuxtLink to="/open-source">Open source</NuxtLink>
      <NuxtLink to="/start">Start a project</NuxtLink>
      <NuxtLink to="/products/hams#get" class="btn">Get Hams</NuxtLink>
    </nav>
  </header>
</template>
