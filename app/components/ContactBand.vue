<script setup lang="ts">
import { EMAIL } from "~~/content/site";

withDefaults(defineProps<{ title?: string }>(), { title: "Tell us what needs to move." });
</script>

<template>
  <section id="contact" class="ch c-ink cta" aria-labelledby="contact-h">
    <div class="g">
      <h2 id="contact-h" class="rv">{{ title }}</h2>
      <!-- A plain GET form: /start picks the email up from the query, with or without script. -->
      <form action="/start" method="get">
        <label for="contact-email" class="sr-only">Your email</label>
        <input id="contact-email" name="email" type="email" placeholder="you@company.com" autocomplete="email" maxlength="254">
        <button class="btn" type="submit">Start <span class="ar" aria-hidden="true">→</span></button>
      </form>
      <p class="after">We reply from Kerala, in English or Malayalam. Prefer to write first? <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>.</p>
    </div>
  </section>
</template>
