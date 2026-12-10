<script setup lang="ts">
const props = withDefaults(defineProps<{
  faqs: readonly { question: string; answer: string }[];
  title?: string;
  lead?: string;
  chapter?: string;
  schema?: boolean;
}>(), { title: "Fair questions.", lead: "Straight answers before you write to us.", chapter: "c-paper", schema: true });

if (props.schema) useSchema([faqNode([...props.faqs])]);
</script>

<template>
  <section :class="['ch', chapter]" aria-labelledby="faq-h">
    <div class="g">
      <div class="fq-h">
        <h2 id="faq-h" class="h2-s">{{ title }}</h2>
        <p>{{ lead }}</p>
      </div>
      <div class="fq">
        <details v-for="(f, i) in faqs" :key="f.question" name="faq" :open="i === 0">
          <summary>{{ f.question }}<span class="pm" aria-hidden="true" /></summary>
          <p>{{ f.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>
