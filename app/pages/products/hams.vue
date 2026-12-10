<script setup lang="ts">
import { hams, privateApps, hamsPlatforms, hamsFaqs } from "~~/content/products";

const { out, t, launch } = useLaunch();
const platforms = computed(() => hamsPlatforms(out.value));
const faqs = computed(() => hamsFaqs(out.value));
const copied = ref(false);
async function copyCommand() {
  try {
    await navigator.clipboard.writeText(hams.installCommand);
    copied.value = true;
    setTimeout(() => (copied.value = false), 2000);
  } catch { /* the command stays selectable */ }
}


usePageSeo({
  title: "Hams by WUSLA · Free voice typing for Mac and Android",
  absoluteTitle: true,
  description: `Hams is free voice typing for Mac and Android, ${out.value ? "out now" : "launching 16 December 2026"}. Hold a key, talk, and clean text lands in the app you were using. The speech model runs on your device.`,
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
    operatingSystem: "macOS 12 or later, Android",
    downloadUrl: hams.download,
    installUrl: hams.installGuide,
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
          <p class="lh-chip" style="margin: 0 0 22px"><span class="dot" aria-hidden="true" /><template v-if="out">Out now on {{ launch.what }}</template><template v-else>Launching {{ launch.short }} on {{ launch.what }}<template v-if="t.ready"> · {{ t.days }}d {{ t.hours }}h {{ t.minutes }}m</template></template></p>
          <h1 id="hams-h1" style="font-size: clamp(3rem, 1.6rem + 5vw, 6rem)">{{ hams.tagline }}</h1>
          <p class="lead">{{ hams.description }}</p>
          <ul class="status">
            <li v-for="p in platforms" :key="p.name">
              <b>{{ p.name }}</b>
              <span :class="{ live: p.live }"><span v-if="p.live" class="dot" style="background: var(--mint)" aria-hidden="true" />{{ p.status }}</span>
            </li>
          </ul>
          <div class="acts">
            <a class="btn" :href="hams.download" rel="noopener">Download for Mac <span class="ar" aria-hidden="true">→</span></a>
            <a v-if="out" class="btn lh-2" :href="hams.androidUrl" rel="noopener">Get it on Android</a>
            <a v-else class="tl" href="#get">Other ways to install</a>
          </div>
          <p class="lh-fine">{{ hams.price }}. {{ hams.requirements }}.</p>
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
          <p>Four things. Your voice isn't one of them unless you choose Hams cloud. {{ hams.meaning }}</p>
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
          <p>Hams for Android. {{ out ? "Free on Google Play." : `On Google Play from ${launch.date}.` }}</p>
        </div>
        <div class="split-b rv">
          <p class="lead" style="max-width: 44ch">{{ hams.android }}</p>
          <p style="margin-top: 24px">It launches together with the Mac app, on the same account. Two more applications of ours, {{ privateApps === 2 ? "both" : "all" }} still private, will follow.</p>
          <p style="margin-top: 20px"><a class="tl" :href="hams.androidUrl" rel="noopener">{{ out ? "Get Hams for Android" : "Hams for Android on hams.wusla.co" }}</a></p>
        </div>
      </div>
    </section>

    <LaunchTimeline />

    <FaqSection :faqs="faqs" title="Questions about Hams." lead="The short answers. The full ones are on hams.wusla.co." />

    <section id="get" class="ch c-hams" aria-labelledby="dl-h">
      <div class="g">
        <h2 id="dl-h" class="h2 full rv">Hold the key. Say something.</h2>
        <p class="lead full rv" style="margin-top: 24px; color: var(--soft)">{{ out ? `Hams is out on ${launch.what}.` : `Hams launches on ${launch.what} on ${launch.date}. The Mac app is ready today.` }} {{ hams.price }}.</p>
        <div class="get full">
          <div class="get-c rv">
            <p class="hw-tag" style="color: var(--mint)">Mac · {{ hams.requirements }}</p>
            <h3>Download the app</h3>
            <p>Drag Hams into Applications. The first time you open it, macOS asks you to allow it under Privacy &amp; Security, because Hams isn't registered with Apple. You do this once.</p>
            <div class="acts">
              <a class="btn" :href="hams.download" rel="noopener">Download for Mac <span class="ar" aria-hidden="true">→</span></a>
              <a class="tl" :href="hams.installGuide" rel="noopener">Install guide</a>
            </div>
          </div>
          <div class="get-c rv">
            <p class="hw-tag" style="color: var(--mint)">Mac · Terminal</p>
            <h3>Or install with one line</h3>
            <p>Downloads Hams, puts it in Applications and opens it, without the macOS warning.</p>
            <div class="cmd">
              <code>{{ hams.installCommand }}</code>
              <button type="button" @click="copyCommand">{{ copied ? "Copied" : "Copy" }}</button>
            </div>
          </div>
          <div class="get-c rv">
            <p class="hw-tag" style="color: var(--mint)">Android keyboard</p>
            <h3>{{ out ? "Get it on Google Play" : `On Google Play, ${launch.short}` }}</h3>
            <p>{{ out ? "Free, with the same account as the Mac." : "The Android keyboard goes public on launch day, with the same account as the Mac." }}</p>
            <div class="acts"><a :class="out ? 'btn' : 'tl'" :href="hams.androidUrl" rel="noopener">{{ out ? "Get Hams for Android" : "Hams for Android" }}</a></div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
