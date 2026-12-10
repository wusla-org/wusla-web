<script setup lang="ts">
const t = useKeralaTime();
const filled = computed(() => Math.floor(t.second / 5));
</script>

<template>
  <div>
    <p class="big" aria-live="off">
      <template v-if="t.ready">{{ t.hour }}<span class="colon">:</span>{{ t.minute }}<small>{{ t.ap }}</small></template>
      <template v-else>Kerala</template>
    </p>
    <p class="sd-sub">
      <template v-if="t.ready">{{ t.day }} in Kerala, India. {{ t.same ? "Same time zone as you." : `That's ${t.local} where you are.` }}</template>
      <template v-else>Kerala, India. India Standard Time, UTC+5:30.</template>
    </p>
    <div class="sec" aria-hidden="true"><i v-for="n in 12" :key="n" :class="{ on: t.ready && n - 1 <= filled }" /></div>
  </div>
</template>
