<script setup lang="ts">
import { hams, hamsTimeline, launch } from "~~/content/products";

withDefaults(defineProps<{ chapter?: string }>(), { chapter: "c-em" });

const { out, t } = useLaunch();
const items = computed(() => hamsTimeline(out.value));
/** Filled in once mounted, so a prerendered page never shows a count frozen at build time. */
const left = computed(() => {
  if (!t.ready || out.value) return "";
  if (t.days > 1) return `${t.days} days to go`;
  if (t.days === 1) return `1 day and ${t.hours} hours to go`;
  return `${t.hours} h ${t.minutes} min to go`;
});
</script>

<template>
  <section id="road" class="ch" :class="chapter" aria-labelledby="road-h">
    <div class="g">
      <div class="road-h rv">
        <h2 id="road-h" class="h2-s">{{ out ? "How Hams got here." : `The road to ${launch.short}.` }}</h2>
        <p class="lead">
          {{ out
            ? `Free on Mac and Android since ${launch.date}.`
            : `The Mac app is out already, and free. On ${launch.date} Hams launches on Mac and Android together.` }}
        </p>
      </div>

      <ol class="road full" :style="{ '--n': items.length }">
        <li v-for="m in items" :key="m.title" class="rv" :class="`is-${m.state}`" :aria-current="m.state === 'now' ? 'step' : undefined">
          <span class="road-dot" aria-hidden="true" />
          <p class="road-when"><time v-if="m.iso" :datetime="m.iso">{{ m.when }}</time><template v-else>{{ m.when }}</template></p>
          <h3>{{ m.title }}</h3>
          <p class="road-copy">{{ m.copy }}</p>
          <p v-if="m.state === 'launch' && left" class="road-left">{{ left }}</p>
          <a v-if="m.href" class="tl" :href="m.href" rel="noopener">Release notes</a>
          <a v-if="m.state === 'now'" class="btn road-btn" :href="hams.download" rel="noopener">Download for Mac <span class="ar" aria-hidden="true">→</span></a>
        </li>
      </ol>
    </div>
  </section>
</template>
