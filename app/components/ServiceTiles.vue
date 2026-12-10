<script setup lang="ts">
import { services } from "~~/content/services";

const by = Object.fromEntries(services.map(s => [s.slug, s]));
const s = (slug: string) => by[slug]!;
</script>

<template>
  <div class="tiles">
    <NuxtLink class="tile wide rv" to="/services/web-applications">
      <div class="art t-deep"><div class="shot"><BrowserFrame url="https://sportify-wafy-sports.vercel.app/" name="WAFY Sports" image="/assets/work/wafy-sports.webp" /></div></div>
      <h3>{{ s("web-applications").name }}</h3><p>Results and standings for WAFY Sports.</p>
    </NuxtLink>
    <NuxtLink class="tile rv" to="/services/mobile-apps">
      <div class="art t-mint">
        <div class="phone" aria-hidden="true">
          <div class="phone-in">
            <span class="bub them">Are you still coming tonight?</span>
            <span class="bub">Running ten minutes late, save me a seat</span>
            <span class="kb"><span class="mic" /></span>
          </div>
        </div>
      </div>
      <h3>{{ s("mobile-apps").name }}</h3><p>The Hams keyboard for Android is next.</p>
    </NuxtLink>
    <NuxtLink class="tile rv" to="/services/business-websites">
      <div class="art t-paper"><div class="shot"><BrowserFrame url="https://bewingoindia.com/" name="BeWingo India" image="/assets/work/bewingo-india.webp" /></div></div>
      <h3>{{ s("business-websites").name }}</h3><p>From spice catalogue to export enquiry.</p>
    </NuxtLink>
    <NuxtLink class="tile rv" to="/services/desktop-software">
      <div class="art t-hams">
        <div class="mac" aria-hidden="true">
          <div class="mac-bar"><i /><i /><i /></div>
          <div class="mac-body"><img src="/assets/hams-icon.png" alt="" width="256" height="256" loading="lazy"><b>Hams for Mac</b><span class="pill on"><span class="wave"><i /><i /><i /><i /><i /></span>Listening</span></div>
        </div>
      </div>
      <h3>{{ s("desktop-software").name }}</h3><p>Hams runs its speech model on your Mac.</p>
    </NuxtLink>
    <NuxtLink class="tile rv" to="/services/product-design">
      <div class="art t-em"><div class="flow" aria-hidden="true"><span><i /><i /><i /></span><b>→</b><span><i /><i /><i /><i /></span><b>→</b><span><i /><i /></span></div></div>
      <h3>{{ s("product-design").name }}</h3><p>Flows you can try before code is written.</p>
    </NuxtLink>
  </div>
</template>
