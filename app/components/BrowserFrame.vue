<script setup lang="ts">
import { host } from "~~/content/work";

defineProps<{ url: string; name: string; image?: string; eager?: boolean }>();
</script>

<template>
  <div v-if="image" class="frame">
    <div class="frame-bar" aria-hidden="true"><i /><i /><i /><span>{{ host(url) }}</span></div>
    <img :src="image" :alt="`The ${name} website, built by WUSLA`" width="1200" height="833" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : undefined">
  </div>
  <div v-else class="arch">
    <b>Archived</b>
    <span>The public demo was offline when we checked in September 2026. Ask us and we will walk you through it.</span>
  </div>
</template>
