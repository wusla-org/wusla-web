<script setup lang="ts">
import { addresses } from "~~/content/site";
import { privateApps } from "~~/content/products";

const t = useKeralaTime();
</script>

<template>
  <section class="ch c-deep hero" aria-labelledby="studio-h">
    <p class="hero-k rv">Hams is made by WUSLA</p>
    <h2 id="studio-h" class="rv"><span class="l1">Made to</span> <span class="l2">be used.</span></h2>
    <div class="hero-foot">
      <p class="hero-clock rv">
        <span class="dot" aria-hidden="true" />
        <template v-if="t.ready">It's <b>{{ t.hour }}:{{ t.minute }} {{ t.ap }}</b> on {{ t.day }} at the studio.</template>
        <template v-else>Working with teams anywhere</template>
      </p>
      <div class="hero-say rv">
        <p>WUSLA is an independent software studio. Hams is the first of our own products, and {{ privateApps === 2 ? "two more are" : `${privateApps} more are` }} in private development. We also design and build web, mobile and desktop software for other companies.</p>
        <div class="acts">
          <NuxtLink class="btn" to="/start">Start a project <span class="ar" aria-hidden="true">→</span></NuxtLink>
          <NuxtLink class="tl" to="/work">See our client work</NuxtLink>
        </div>
      </div>
    </div>
    <div class="mq" aria-hidden="true">
      <div v-for="n in 2" :key="n" class="mq-t">
        <template v-for="r in 2" :key="r">
          <template v-for="(a, i) in addresses" :key="a"><b v-if="i === 0">{{ a }}</b><span v-else>{{ a }}</span></template>
        </template>
      </div>
    </div>
  </section>
</template>
