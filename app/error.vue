<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();
const notFound = computed(() => props.error.statusCode === 404);
useSeoMeta({ title: () => (notFound.value ? "Page not found" : "Something went wrong"), robots: "noindex" });
</script>

<template>
  <NuxtLayout>
    <section class="ch c-deep ph" style="min-height: 70svh">
      <div class="g">
        <p class="full big" aria-hidden="true" style="margin-bottom: 24px">{{ notFound ? "404" : "Oops" }}</p>
        <h1>{{ notFound ? "This page moved or never existed." : "Something went wrong." }}</h1>
        <p class="ph-lead">{{ notFound ? "Try the homepage, or tell us what you were looking for." : "Try again in a moment, or email us if it keeps happening." }}</p>
        <div class="acts">
          <button class="btn" type="button" @click="clearError({ redirect: '/' })">Go to the homepage <span class="ar" aria-hidden="true">→</span></button>
          <a class="tl" href="mailto:hello@wusla.co">hello@wusla.co</a>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>
