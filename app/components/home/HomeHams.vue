<script setup lang="ts">
import { hams } from "~~/content/products";

const { out, launch } = useLaunch();
const apps = ["Slack", "Mail", "Messages", "Notion", "Cursor", "Linear", "WhatsApp", "Notes"];
</script>

<template>
  <section id="hams" class="ch c-paper" aria-labelledby="hams-h">
    <div class="g">
      <div class="hw-h rv">
        <h2 id="hams-h" class="h2">About a second, start to finish.</h2>
        <p class="lead">Hams pastes into whatever you're typing in, then puts your clipboard back as it was.</p>
        <ul class="hw-apps" aria-label="Works in apps like">
          <li v-for="a in apps" :key="a">{{ a }}</li>
        </ul>
      </div>

      <ol class="hw-steps full">
        <li v-for="(s, i) in hams.steps" :key="s.title" class="rv">
          <span class="hw-n" aria-hidden="true">{{ i + 1 }}</span>
          <p class="hw-when">{{ s.when }}</p>
          <h3>{{ s.title }}</h3>
          <p>{{ s.copy }}</p>
        </li>
      </ol>

      <div class="hw-pair full">
        <article class="hw-card hw-and rv">
          <p class="hw-tag"><span class="dot" aria-hidden="true" />{{ out ? "Free on Google Play" : `Google Play · ${launch.short}` }}</p>
          <h3>On your phone, too.</h3>
          <p>{{ hams.android }}</p>
          <a class="tl" :href="hams.androidUrl" rel="noopener">{{ out ? "Get Hams for Android" : "Hams for Android" }}</a>
        </article>
        <article class="hw-card rv">
          <p class="hw-tag">Privacy</p>
          <h3>Your voice stays with you.</h3>
          <dl class="hw-priv">
            <div v-for="p in hams.privacy" :key="p.what"><dt>{{ p.what }}</dt><dd>{{ p.where }}</dd></div>
          </dl>
        </article>
      </div>

      <div class="hw-go full rv">
        <p>{{ hams.meaning }} Free, with an email sign-in.</p>
        <div class="acts">
          <a class="btn" :href="hams.download" rel="noopener">Download for Mac <span class="ar" aria-hidden="true">→</span></a>
          <NuxtLink class="tl" to="/products/hams">Everything about Hams</NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
