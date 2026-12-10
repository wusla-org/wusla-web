<script setup lang="ts">
/* One line above the header on every page that doesn't already lead with
   Hams: the launch date and countdown, then "out now" from launch day. */
const { out, t, launch } = useLaunch();
const route = useRoute();
const hidden = computed(() => route.path === "/" || route.path.startsWith("/products/hams"));
const left = computed(() => (t.days > 0 ? `${t.days}d ${t.hours}h` : `${t.hours}h ${t.minutes}m`));
</script>

<template>
  <NuxtLink v-if="!hidden" to="/products/hams" class="lb">
    <span class="dot" aria-hidden="true" />
    <template v-if="out"><b>Hams is out</b> on {{ launch.what }}. Free voice typing.</template>
    <template v-else><b>Hams launches {{ launch.short }}</b> on {{ launch.what }}<span v-if="t.ready" class="lb-t"> · {{ left }} to go</span></template>
    <span class="lb-go">{{ out ? "Get it" : "See Hams" }} <span aria-hidden="true">→</span></span>
  </NuxtLink>
</template>
