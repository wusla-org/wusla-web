<script setup lang="ts">
import { hams } from "~~/content/products";

const { out, t, launch } = useLaunch();
const pad = (n: number) => String(n).padStart(2, "0");
const units = computed(() => [
  { n: t.days, label: t.days === 1 ? "day" : "days" },
  { n: t.hours, label: t.hours === 1 ? "hour" : "hours" },
  { n: t.minutes, label: "min" },
  { n: t.seconds, label: "sec" },
]);
const platforms = computed(() => (out.value ? hams.platformsLaunched : hams.platforms));
</script>

<template>
  <section class="ch c-hams lh" aria-labelledby="hero-h">
    <div class="g">
      <div class="lh-t">
        <div class="lh-id">
          <img :src="hams.icon" alt="" width="256" height="256" fetchpriority="high">
          <p><b>Hams</b> by WUSLA</p>
          <p class="lh-chip">
            <span class="dot" aria-hidden="true" />
            <template v-if="out">Out now on {{ launch.what }}</template>
            <template v-else>Launching {{ launch.short }} on {{ launch.what }}</template>
          </p>
        </div>
        <h1 id="hero-h"><span>You talk.</span> <span>Hams types.</span></h1>
        <p class="lh-lead">Free voice typing for Mac and Android. Hold a key, say it once, and clean text lands in the app you were in, without the ums.</p>
        <div class="acts">
          <a class="btn" :href="hams.download" rel="noopener">Download for Mac <span class="ar" aria-hidden="true">→</span></a>
          <a v-if="out" class="btn lh-2" :href="hams.androidUrl" rel="noopener">Get it on Android</a>
          <NuxtLink v-else class="tl" to="/products/hams">See how it works</NuxtLink>
        </div>
        <p class="lh-fine">Free. macOS 12 or later, Apple Silicon and Intel.<template v-if="!out"> The Mac app is ready to try today.</template></p>
      </div>

      <div class="lh-demo"><HamsDemo /></div>

      <div class="lh-base">
        <div v-if="!out" class="lh-count">
          <p class="lh-cl">Until launch · {{ launch.date }}, midnight in Kerala</p>
          <ol v-if="t.ready" class="cd" role="timer" :aria-label="`${t.days} days, ${t.hours} hours and ${t.minutes} minutes until Hams launches`">
            <li v-for="u in units" :key="u.label"><b>{{ pad(u.n) }}</b><span>{{ u.label }}</span></li>
          </ol>
          <p v-else class="cd-date">{{ launch.short }}</p>
        </div>
        <div v-else class="lh-count">
          <p class="lh-cl">Launched {{ launch.date }}</p>
          <p class="cd-date">Out now.</p>
        </div>
        <ul class="lh-pl">
          <li v-for="p in platforms" :key="p.name">
            <b>{{ p.name }}</b>
            <span :class="{ live: p.live }"><span v-if="p.live" class="dot" style="background: var(--mint)" aria-hidden="true" />{{ p.status }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
