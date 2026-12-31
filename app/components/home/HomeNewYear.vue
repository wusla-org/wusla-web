<script setup lang="ts">
/* The 2027 New Year opening, above the Hams hero. Seasonal: to take it
   down, revert the commit that added it. */
</script>

<template>
  <section class="ch c-ny ny" aria-labelledby="ny-h">
    <p class="ny-k">Happy New Year</p>
    <div class="ny-yr" role="img" aria-label="2027">
      <img src="/assets/newyear/2027-20.webp" alt="" width="847" height="504" fetchpriority="high">
      <img src="/assets/newyear/2027-27.webp" alt="" width="779" height="496" fetchpriority="high">
    </div>
    <div class="ny-foot">
      <h2 id="ny-h">Something greater.</h2>
      <div class="acts">
        <NuxtLink class="btn" to="/start">Start a project <span class="ar" aria-hidden="true">→</span></NuxtLink>
        <a class="tl" href="#hero-h">Meet Hams <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>
</template>
