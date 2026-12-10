<script setup lang="ts">
const props = withDefaults(defineProps<{
  title: string;
  lead?: string;
  chapter?: string;
  crumbs?: { name: string; to: string }[];
}>(), { chapter: "c-paper", lead: undefined, crumbs: undefined });

if (props.crumbs?.length) useSchema([breadcrumbNode(props.crumbs)]);
</script>

<template>
  <section :class="['ch', 'ph', chapter]">
    <div class="g">
      <nav v-if="crumbs?.length" aria-label="Breadcrumb" class="full">
        <ol class="crumbs">
          <li v-for="(c, i) in crumbs" :key="c.to">
            <NuxtLink v-if="i < crumbs.length - 1" :to="c.to">{{ c.name }}</NuxtLink>
            <span v-else aria-current="page">{{ c.name }}</span>
          </li>
        </ol>
      </nav>
      <h1>{{ title }}</h1>
      <p v-if="lead" class="ph-lead">{{ lead }}</p>
      <div v-if="$slots.side" class="ph-side"><slot name="side" /></div>
      <div v-if="$slots.acts" class="acts"><slot name="acts" /></div>
      <slot />
    </div>
  </section>
</template>
