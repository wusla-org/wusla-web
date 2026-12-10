<script setup lang="ts">
import { EMAIL, GITHUB } from "~~/content/site";
import { services } from "~~/content/services";
import { work } from "~~/content/work";

const year = new Date().getFullYear();
</script>

<template>
  <footer class="ft">
    <div class="g">
      <ul class="places">
        <li><a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a></li>
        <li><a :href="GITHUB" rel="noopener">github.com/wusla-org</a></li>
        <li><span>Kerala, India</span></li>
      </ul>
      <div class="cols">
        <div>
          <h2>Products</h2>
          <ul>
            <li><NuxtLink to="/products/hams">Hams</NuxtLink></li>
            <li><a href="https://hams.wusla.co/download" rel="noopener">Download Hams for Mac</a></li>
          </ul>
        </div>
        <div>
          <h2>Work</h2>
          <ul><li v-for="w in work" :key="w.slug"><NuxtLink :to="`/work/${w.slug}`">{{ w.name }}</NuxtLink></li></ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul><li v-for="s in services" :key="s.slug"><NuxtLink :to="`/services/${s.slug}`">{{ s.name }}</NuxtLink></li></ul>
        </div>
        <div>
          <h2>Studio</h2>
          <ul>
            <li><NuxtLink to="/studio">About</NuxtLink></li>
            <li><NuxtLink to="/open-source">Open source</NuxtLink></li>
            <li><NuxtLink to="/start">Start a project</NuxtLink></li>
          </ul>
        </div>
      </div>
      <div class="legal">
        <span>© {{ year }} WUSLA. Independent software studio, Kerala, India.</span>
        <a href="#top">Back to top</a>
      </div>
    </div>
    <div class="giant" aria-hidden="true"><span>w</span><span>u</span><span>s</span><span>l</span><span>a</span></div>
  </footer>
</template>
