<script setup lang="ts">
import { workingSteps } from "~~/content/studio";

const open = ref(0);
</script>

<template>
  <div class="acc">
    <button
      v-for="(s, i) in workingSteps"
      :key="s.title"
      type="button"
      :class="['st', `s${i + 1}`]"
      :aria-expanded="open === i"
      :aria-label="s.title"
      @click="open = i"
    >
      <span class="nm" aria-hidden="true">{{ s.title }}</span>
      <span class="in">
        <b>{{ s.title }}</b>
        <span />
        <span><p>{{ s.copy }}</p><small>You keep: {{ s.output.toLowerCase() }}</small></span>
      </span>
    </button>
  </div>
</template>
