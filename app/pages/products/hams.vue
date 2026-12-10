<script setup lang="ts">
import { hams, privateApps } from "~~/content/products";


usePageSeo({
  title: "Hams by WUSLA · Free voice typing for Mac",
  absoluteTitle: true,
  description: "Hams is a free voice-typing app for Mac by WUSLA. Hold a key, talk, and clean text lands in the app you were using. The speech model runs on your Mac.",
  image: "/og/hams.png",
});

const crumbs = [{ name: "Home", to: "/" }, { name: "Hams", to: "/products/hams" }];
useSchema([
  breadcrumbNode(crumbs),
  {
    "@type": "SoftwareApplication",
    "@id": hams.id,
    name: "Hams",
    url: hams.url,
    image: abs(hams.icon),
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS 12 or later",
    description: hams.oneLine,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: orgRef,
    author: orgRef,
    subjectOf: { "@id": abs("/products/hams") },
  },
  { "@type": "WebPage", "@id": abs("/products/hams"), url: abs("/products/hams"), name: "Hams by WUSLA", about: { "@id": hams.id }, isPartOf: { "@id": "https://wusla.co/#site" } },
]);
</script>

<template>
  <div>
    <section class="ch c-hams ph" aria-labelledby="hams-h1">
      <div class="g">
        <nav aria-label="Breadcrumb" class="full">
          <ol class="crumbs"><li><NuxtLink to="/">Home</NuxtLink></li><li><span aria-current="page">Hams</span></li></ol>
        </nav>
        <div class="hm-t">
          <div class="hm-id"><img :src="hams.icon" alt="Hams app icon" width="256" height="256" fetchpriority="high"><span>Hams by WUSLA</span></div>
          <h1 id="hams-h1" style="font-size: clamp(3rem, 1.6rem + 5vw, 6rem)">{{ hams.tagline }}</h1>
          <p class="lead">{{ hams.description }}</p>
          <ul class="status">
            <li v-for="p in hams.platforms" :key="p.name">
              <b>{{ p.name }}</b>
              <span :class="{ live: p.live }"><span v-if="p.live" class="dot" style="background: var(--mint)" aria-hidden="true" />{{ p.status }}</span>
            </li>
          </ul>
          <div class="acts">
            <a class="btn" :href="hams.url" rel="noopener">Download at hams.wusla.co <span class="ar" aria-hidden="true">→</span></a>
            <span class="small soft">{{ hams.price }}. {{ hams.requirements }}.</span>
          </div>
        </div>
        <div class="hm-demo"><HamsDemo /></div>
      </div>
    </section>

    <section class="ch c-paper" aria-labelledby="how-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="how-h" class="h2-s">From your voice to your cursor.</h2>
          <p>One dictation takes about a second. Nothing about it pulls you out of the app you're in.</p>
        </div>
        <div class="split-b">
          <ol class="rows" style="list-style: none">
            <li v-for="s in hams.steps" :key="s.title" class="rv">
              <h3>{{ s.title }}</h3>
              <div><p class="small" style="color: var(--em-lit); font-weight: 500">{{ s.when }}</p><p>{{ s.copy }}</p></div>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <section class="ch c-ink" aria-labelledby="feat-h">
      <div class="g">
        <h2 id="feat-h" class="h2-s full rv" style="max-width: 16ch">Switch on what you need.</h2>
        <div class="full cards" style="margin-top: 40px">
          <div v-for="f in hams.features" :key="f.title" class="card rv"><h3>{{ f.title }}</h3><p>{{ f.copy }}</p></div>
        </div>
      </div>
    </section>

    <section class="ch c-em" aria-labelledby="priv-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="priv-h" class="h2-s">What leaves your Mac.</h2>
          <p>Four things, and none of them is what you say. {{ hams.meaning }}</p>
        </div>
        <dl class="split-b facts-tbl rv">
          <div v-for="p in hams.privacy" :key="p.what"><dt>{{ p.what }}</dt><dd>{{ p.where }}</dd></div>
        </dl>
      </div>
    </section>

    <section class="ch c-paper2" aria-labelledby="and-h">
      <div class="g">
        <div class="split-h rv">
          <h2 id="and-h" class="h2-s">Talk to your phone, too.</h2>
          <p>Hams for Android. Coming soon to Google Play.</p>
        </div>
        <div class="split-b rv">
          <p class="lead" style="max-width: 44ch">{{ hams.android }}</p>
          <p style="margin-top: 24px">We'll link the Play listing here and on hams.wusla.co the day it's public. Two more applications of ours, {{ privateApps === 2 ? "both" : "all" }} still private, will follow.</p>
        </div>
      </div>
    </section>

    <FaqSection :faqs="hams.faqs" title="Questions about Hams." lead="The short answers. The full ones are on hams.wusla.co." />

    <section class="ch c-hams ch-tight" aria-labelledby="dl-h">
      <div class="g">
        <h2 id="dl-h" class="h2 full rv">Hold the key. Say something.</h2>
        <div class="acts full" style="margin-top: 32px">
          <a class="btn" :href="hams.url" rel="noopener">Get Hams for Mac <span class="ar" aria-hidden="true">→</span></a>
          <a class="tl" :href="hams.installGuide" rel="noopener">Install guide</a>
        </div>
      </div>
    </section>
  </div>
</template>
