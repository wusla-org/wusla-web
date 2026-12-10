<script setup lang="ts">
import { addresses } from "~~/content/site";

const t = useKeralaTime();
</script>

<template>
  <section class="ch c-deep hero" aria-labelledby="hero-h">
    <h1 id="hero-h"><span class="l1">Made to</span><span class="l2">be used.</span></h1>
    <div class="hero-foot">
      <p class="hero-clock">
        <span class="dot" aria-hidden="true" />
        <template v-if="t.ready">It's <b>{{ t.hour }}:{{ t.minute }} {{ t.ap }}</b> on {{ t.day }} in Kerala.</template>
        <template v-else>Kerala, India</template>
      </p>
      <div class="hero-say">
        <p>WUSLA is an independent software studio in Kerala, India. We design and build web, mobile and desktop software, including Hams, our own voice-typing app.</p>
        <div class="acts">
          <NuxtLink class="btn" to="/start">Start a project <span class="ar" aria-hidden="true">→</span></NuxtLink>
          <NuxtLink class="tl" to="/products/hams">Meet Hams</NuxtLink>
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
