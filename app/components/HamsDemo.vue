<script setup lang="ts">
import { hams } from "~~/content/products";

/* A recreation of Hams's clean-up. It renders the finished first example on
   the server, so it reads without script, then types the examples in a
   loop once it scrolls into view. Under reduced motion it stays still and
   offers a Next button instead. */
const demos = hams.demos;
const i = ref(0);
const d = computed(() => demos[i.value]!);
const words = computed(() => d.value.heard.split(" "));

const shown = ref(words.value.length);
const struck = ref(true);
const typed = ref(d.value.out.length);
const typing = ref(false);
const listening = ref(false);
const state = ref("Done");
const toast = ref(true);
const playing = ref(false);
const reduce = ref(false);
const root = ref<HTMLElement | null>(null);

let token = 0;
let timer: ReturnType<typeof setTimeout> | undefined;
let io: IntersectionObserver | undefined;
let mq: MediaQueryList | undefined;
const wait = (ms: number) => new Promise<void>(resolve => { timer = setTimeout(resolve, ms); });

async function run(t: number) {
  while (playing.value && t === token) {
    const count = words.value.length;
    shown.value = 0; struck.value = false; typed.value = 0; typing.value = true; toast.value = false;
    listening.value = true; state.value = "Listening";
    for (let k = 1; k <= count; k++) { await wait(170); if (t !== token) return; shown.value = k; }
    listening.value = false; state.value = "Cleaning up";
    await wait(500); if (t !== token) return;
    struck.value = true;
    await wait(600); if (t !== token) return;
    state.value = "Writing";
    const n = d.value.out.length;
    for (let k = 1; k <= n; k++) { await wait(24); if (t !== token) return; typed.value = k; }
    typing.value = false; toast.value = true; state.value = "Done";
    await wait(2400); if (t !== token) return;
    i.value = (i.value + 1) % demos.length;
  }
}

function finish() {
  shown.value = words.value.length; struck.value = true; typed.value = d.value.out.length;
  typing.value = false; listening.value = false; state.value = "Done"; toast.value = true;
}

function setPlay(p: boolean) {
  playing.value = p; token++; clearTimeout(timer);
  if (p) run(token); else finish();
}

function next() { i.value = (i.value + 1) % demos.length; finish(); }

function autoplay() {
  if (!root.value) return;
  io?.disconnect();
  io = new IntersectionObserver((entries) => {
    // A callback queued before reduced motion was switched on can still arrive after disconnect().
    if (!reduce.value && entries.some(e => e.isIntersecting)) { setPlay(true); io?.disconnect(); }
  }, { threshold: 0.35 });
  io.observe(root.value);
}

/* If the visitor turns reduced motion on mid-loop, stop typing and show the Next button. */
function onMotionChange() {
  reduce.value = !!mq?.matches;
  if (reduce.value) { io?.disconnect(); setPlay(false); }
}

onMounted(() => {
  mq = matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onMotionChange);
  reduce.value = mq.matches;
  if (!reduce.value) autoplay();
});
onBeforeUnmount(() => { token++; clearTimeout(timer); io?.disconnect(); mq?.removeEventListener("change", onMotionChange); });
</script>

<template>
  <div ref="root">
    <div class="app" role="group" aria-label="Hams demo">
      <div class="app-bar"><i /><i /><i /><span>{{ d.app }}</span></div>
      <div class="pane">
        <div>
          <p class="lbl">Heard</p>
          <p class="heard"><template v-for="(w, k) in words.slice(0, shown)" :key="k"><s v-if="struck && d.drop.includes(w)">{{ w }}</s><template v-else>{{ w }}</template>{{ k < shown - 1 ? " " : "" }}</template></p>
        </div>
        <div>
          <p class="lbl">Written</p>
          <p class="written">{{ d.out.slice(0, typed) }}<span v-if="typing" class="caret" /></p>
        </div>
        <div class="app-foot">
          <span class="pill" :class="{ on: listening }"><span class="wave" aria-hidden="true"><i /><i /><i /><i /><i /></span>{{ state }}</span>
          <span class="toast" :class="{ on: toast }">Pasted into {{ d.to }}</span>
        </div>
      </div>
    </div>
    <div class="demo-ctl">
      <span>A recreation of Hams's clean-up, running in this page.</span>
      <button v-if="reduce" type="button" @click="next">Next example</button>
      <button v-else type="button" :aria-pressed="playing" @click="setPlay(!playing)">{{ playing ? "Pause" : "Play" }}</button>
    </div>
  </div>
</template>
