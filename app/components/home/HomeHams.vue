<script setup lang="ts">
import { hams, privateApps } from "~~/content/products";
</script>

<template>
  <section id="hams" class="ch c-hams" aria-labelledby="hams-h">
    <div class="g">
      <div class="hm-t rv">
        <div class="hm-id"><img :src="hams.icon" alt="" width="256" height="256" loading="lazy"><span>Hams</span></div>
        <h2 id="hams-h" class="h2-s">{{ hams.tagline }}</h2>
        <p class="lead">Our first product. {{ hams.description }}</p>
        <ul class="status">
          <li v-for="p in hams.platforms" :key="p.name">
            <b>{{ p.name }}</b>
            <span :class="{ live: p.live }"><span v-if="p.live" class="dot" style="background: var(--mint)" aria-hidden="true" />{{ p.status }}</span>
          </li>
        </ul>
        <div class="acts">
          <NuxtLink class="btn" to="/products/hams">Meet Hams <span class="ar" aria-hidden="true">→</span></NuxtLink>
          <a class="tl" :href="hams.url" rel="noopener">Download at hams.wusla.co</a>
        </div>
      </div>
      <div class="hm-demo zm"><HamsDemo /></div>
      <div class="more rv">
        <p>{{ privateApps === 2 ? "Two more applications" : `${privateApps} more applications` }} of our own are in private development. Each will appear here when it's useful in public.</p>
        <NuxtLink class="tl" to="/start">Start a project with us</NuxtLink>
      </div>
    </div>
  </section>
</template>
