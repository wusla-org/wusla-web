<script setup lang="ts">
import { findService } from "~~/content/services";
import { EMAIL } from "~~/content/site";

usePageSeo({
  title: "Start a project",
  description: "Tell WUSLA what you want to build or improve. A short private brief goes straight to the studio in Kerala, and we reply by email.",
});

const route = useRoute();
const q = (k: string) => (typeof route.query[k] === "string" ? (route.query[k] as string) : "");
const stageFromHome = new Map([["idea", "idea"], ["designs", "design"], ["product", "working"], ["system", "rebuild"]]);
const serviceName = ref("");

const step = ref(0);
const submissionStatus = ref<"idle" | "sending" | "success" | "error">("idle");
const questionHeading = ref<HTMLElement | null>(null);

const brief = reactive({
  project: "",
  intent: "",
  stage: "",
  timing: "",
  budget: "",
  name: "",
  email: "",
  company: "",
  reference: "",
});
/* /start is prerendered without a query string, so the prefill from
   ?email, ?stage and ?service (the home contact band, the starting-point
   tabs and the service pages) is applied in the browser. */
onMounted(() => {
  serviceName.value = findService(q("service"))?.name ?? "";
  brief.email ||= q("email").slice(0, 254);
  brief.stage ||= stageFromHome.get(q("stage")) ?? "";
});

const steps = [
  { short: "The opportunity", prompt: "Tell us what should exist." },
  { short: "The work", prompt: "Name the kind of work." },
  { short: "The starting point", prompt: "Show us where things stand." },
  { short: "The timing", prompt: "Give the work some context." },
  { short: "The introduction", prompt: "Tell us where to reply." },
  { short: "Review your note", prompt: "Make sure it sounds like you." },
];

const intentOptions = [
  { value: "new-product", title: "A new software product", note: "Turn an idea or opportunity into a thoughtful, working application." },
  { value: "existing-product", title: "An existing product", note: "Improve, extend, or rethink software that is already in use." },
  { value: "technical-problem", title: "A difficult technical problem", note: "Untangle an important constraint in architecture, data, performance, or delivery." },
  { value: "not-sure", title: "We need help finding the right shape", note: "Start with the problem and work out the right intervention together." },
];

const stageOptions = [
  { value: "idea", title: "An idea or early research", note: "The opportunity is clear, but the product is not yet defined." },
  { value: "design", title: "Designs or a prototype", note: "The experience has begun taking shape and needs a path to production." },
  { value: "working", title: "A working product", note: "People already use it, and the next important move is now visible." },
  { value: "rebuild", title: "A rebuild or scale-up", note: "The current system is holding the product or business back." },
];

const timingOptions = [
  { value: "soon", title: "As soon as the right plan is clear" },
  { value: "one-three", title: "Within the next 1 to 3 months" },
  { value: "three-six", title: "Within the next 3 to 6 months" },
  { value: "exploring", title: "We are exploring, not scheduling yet" },
];

const labelFor = (options: { value: string; title: string }[], value: string) =>
  options.find((option) => option.value === value)?.title || "Not shared";

const canContinue = computed(() => {
  if (step.value === 0) return brief.project.trim().length >= 20;
  if (step.value === 1) return Boolean(brief.intent);
  if (step.value === 2) return Boolean(brief.stage);
  if (step.value === 3) return true;
  if (step.value === 5) return true;
  return Boolean(
    brief.name.trim().length >= 2 &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email.trim()) &&
      (!brief.reference.trim() || /^https?:\/\/\S+\.\S+$/i.test(brief.reference.trim())),
  );
});

const progress = computed(() => ((step.value + 1) / steps.length) * 100);

async function focusQuestion() {
  await nextTick();
  questionHeading.value?.focus({ preventScroll: true });
}

function goNext() {
  if (!canContinue.value || step.value >= steps.length - 1) return;
  step.value += 1;
  focusQuestion();
}

function goBack() {
  if (submissionStatus.value === 'sending') return;
  if (step.value === 0) return;
  step.value -= 1;
  focusQuestion();
}

function visitStep(index: number) {
  if (submissionStatus.value === 'sending') return;
  if (index >= step.value) return;
  step.value = index;
  focusQuestion();
}

function projectMessage() {
  return [
    "PROJECT NOTE",
    "",
    `What we want to create or improve:\n${brief.project.trim()}`,
    "",
    `Kind of work: ${labelFor(intentOptions, brief.intent)}`,
    `Service of interest: ${serviceName.value || "Not specified"}`,
    `Current stage: ${labelFor(stageOptions, brief.stage)}`,
    `Preferred timing: ${labelFor(timingOptions, brief.timing)}`,
    `Investment context: ${brief.budget.trim() || "Not shared"}`,
    `Company: ${brief.company.trim() || "Not shared"}`,
    `Reference: ${brief.reference.trim() || "Not shared"}`,
  ].join("\n");
}

async function submitBrief() {
  if (step.value !== 5 || submissionStatus.value === "sending" || brief.project.trim().length < 20 || !brief.intent || !brief.stage || brief.name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(brief.email.trim())) return;

  submissionStatus.value = "sending";
  try {
    const result = await $fetch<{ success: boolean }>("/api/contact", {
      method: "POST",
      body: {
        name: brief.name.trim(),
        email: brief.email.trim(),
        service: serviceName.value || labelFor(intentOptions, brief.intent),
        message: projectMessage(),
      },
    });
    if (!result.success) throw new Error('Submission was not confirmed');
    submissionStatus.value = "success";
  } catch {
    submissionStatus.value = "error";
  }
}
</script>


<template>
  <div>
    <section class="ch c-paper sp">
      <div class="g">
        <aside class="sp-intro">
          <h1>Tell us what should exist.</h1>
          <p class="lead soft" style="margin-top: 20px">Start with the problem, the ambition or the unfinished thought. We'll work out the technical shape together.</p>
          <p v-if="serviceName" class="sp-chip">About: {{ serviceName }}</p>
          <ol class="sp-steps" aria-label="Project brief progress">
            <li v-for="(item, index) in steps" :key="item.short" :class="{ active: index === step, done: index < step }">
              <button type="button" :disabled="index >= step || submissionStatus === 'sending'" :aria-current="index === step ? 'step' : undefined" @click="visitStep(index)">
                <span>{{ item.short }}</span><span v-if="index < step" aria-hidden="true">✓</span>
              </button>
            </li>
          </ol>
          <p class="small soft">Your note is private and goes straight to WUSLA. Prefer email? <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a></p>
        </aside>

        <section class="sp-card" aria-labelledby="active-question">
          <p class="small soft sp-count">Step {{ step + 1 }} of {{ steps.length }}</p>
          <div class="sp-bar" aria-hidden="true"><span :style="{ width: `${progress}%` }" /></div>

          <div v-if="submissionStatus !== 'success'" class="sp-stage">
            <fieldset :key="step" class="sp-q">
              <legend class="sr-only">{{ steps[step]?.prompt }}</legend>

              <template v-if="step === 0">
                <h2 id="active-question" ref="questionHeading" tabindex="-1">What are you trying to create or improve?</h2>
                <p class="sp-help">A few honest sentences are more useful than a polished pitch.</p>
                <label class="sp-area">
                  <span class="sr-only">Describe the product, problem or opportunity</span>
                  <textarea v-model="brief.project" rows="7" maxlength="1800" placeholder="There is a problem we keep seeing..." @keydown.ctrl.enter="goNext" />
                  <span class="sp-meta small"><span>At least 20 characters</span><span>{{ brief.project.length }} / 1800</span></span>
                </label>
              </template>

              <template v-else-if="step === 1">
                <h2 id="active-question" ref="questionHeading" tabindex="-1">What kind of work is this?</h2>
                <p class="sp-help">Choose the closest answer. It doesn't lock the project into a category.</p>
                <div class="sp-choices">
                  <label v-for="option in intentOptions" :key="option.value" :class="{ on: brief.intent === option.value }">
                    <input v-model="brief.intent" type="radio" name="intent" :value="option.value">
                    <strong>{{ option.title }}</strong><small>{{ option.note }}</small>
                  </label>
                </div>
              </template>

              <template v-else-if="step === 2">
                <h2 id="active-question" ref="questionHeading" tabindex="-1">Where is the work today?</h2>
                <p class="sp-help">We can join before the product is defined or after it is already running.</p>
                <div class="sp-choices">
                  <label v-for="option in stageOptions" :key="option.value" :class="{ on: brief.stage === option.value }">
                    <input v-model="brief.stage" type="radio" name="stage" :value="option.value">
                    <strong>{{ option.title }}</strong><small>{{ option.note }}</small>
                  </label>
                </div>
              </template>

              <template v-else-if="step === 3">
                <h2 id="active-question" ref="questionHeading" tabindex="-1">When would you like to begin?</h2>
                <p class="sp-help">Both answers are optional and can wait for the first conversation.</p>
                <div class="sp-choices">
                  <label v-for="option in timingOptions" :key="option.value" :class="{ on: brief.timing === option.value }">
                    <input v-model="brief.timing" type="radio" name="timing" :value="option.value">
                    <strong>{{ option.title }}</strong>
                  </label>
                </div>
                <label class="sp-field" style="margin-top: 24px">
                  <span>Budget range <small>Optional, any currency</small></span>
                  <input v-model="brief.budget" type="text" maxlength="120" autocomplete="off" placeholder="Share now, or discuss it with us later">
                </label>
              </template>

              <template v-else-if="step === 4">
                <h2 id="active-question" ref="questionHeading" tabindex="-1">Who should we reply to?</h2>
                <p class="sp-help">Your brief is sent with these details and nothing more.</p>
                <div class="sp-grid">
                  <label class="sp-field"><span>Your name</span><input v-model="brief.name" type="text" maxlength="120" autocomplete="name" required></label>
                  <label class="sp-field"><span>Work email</span><input v-model="brief.email" type="email" maxlength="254" autocomplete="email" placeholder="you@company.com" required></label>
                  <label class="sp-field"><span>Company <small>Optional</small></span><input v-model="brief.company" type="text" maxlength="160" autocomplete="organization"></label>
                  <label class="sp-field"><span>Useful link <small>Optional, starting with https://</small></span><input v-model="brief.reference" type="url" maxlength="1000" autocomplete="url" placeholder="https://"></label>
                </div>
              </template>

              <template v-else>
                <h2 id="active-question" ref="questionHeading" tabindex="-1">Make sure it sounds like you.</h2>
                <p class="sp-help">Review your note before sending. You can change any answer.</p>
                <dl class="sp-review">
                  <div><dt>The opportunity <button type="button" @click="visitStep(0)">Edit</button></dt><dd style="white-space: pre-wrap">{{ brief.project }}</dd></div>
                  <div><dt>The work <button type="button" @click="visitStep(1)">Edit</button></dt><dd>{{ labelFor(intentOptions, brief.intent) }}<template v-if="serviceName"><br>{{ serviceName }}</template></dd></div>
                  <div><dt>Starting point <button type="button" @click="visitStep(2)">Edit</button></dt><dd>{{ labelFor(stageOptions, brief.stage) }}</dd></div>
                  <div><dt>Timing and budget <button type="button" @click="visitStep(3)">Edit</button></dt><dd>{{ labelFor(timingOptions, brief.timing) }}<br>{{ brief.budget || "Budget not shared" }}</dd></div>
                  <div><dt>Your details <button type="button" @click="visitStep(4)">Edit</button></dt><dd>{{ brief.name }}<br>{{ brief.email }}<template v-if="brief.company"><br>{{ brief.company }}</template><template v-if="brief.reference"><br>{{ brief.reference }}</template></dd></div>
                </dl>
              </template>
            </fieldset>
          </div>

          <div v-else class="sp-stage" role="status">
            <h2>Your note is with WUSLA.</h2>
            <p class="sp-help">We'll read it carefully and reply to <strong>{{ brief.email }}</strong>.</p>
            <div class="acts" style="margin-top: 28px"><NuxtLink class="btn" to="/">Back to WUSLA <span class="ar" aria-hidden="true">→</span></NuxtLink><a class="tl" :href="`mailto:${EMAIL}`">Add something by email</a></div>
          </div>

          <footer v-if="submissionStatus !== 'success'" class="sp-foot">
            <button v-if="step > 0" type="button" class="sp-back" :disabled="submissionStatus === 'sending'" @click="goBack">← Back</button>
            <span v-else />
            <button v-if="step < steps.length - 1" type="button" class="btn" :disabled="!canContinue" @click="goNext">
              {{ step === 4 ? "Review your note" : "Continue" }} <span class="ar" aria-hidden="true">→</span>
            </button>
            <button v-else type="button" class="btn" :disabled="!canContinue || submissionStatus === 'sending'" @click="submitBrief">
              {{ submissionStatus === "sending" ? "Sending note" : "Send to WUSLA" }} <span v-if="submissionStatus !== 'sending'" class="ar" aria-hidden="true">→</span>
            </button>
          </footer>
          <p v-if="submissionStatus === 'error'" class="sp-error" role="alert">The note couldn't be sent. Please try again or email <a :href="`mailto:${EMAIL}`">{{ EMAIL }}</a>.</p>
          <p class="sr-only" role="status">{{ submissionStatus === "sending" ? "Sending your project note." : "" }}</p>
        </section>
      </div>
    </section>
  </div>
</template>

<style scoped>
.sp { padding-top: clamp(48px, 7vw, 104px); }
.sp-intro { grid-column: 1 / 5; align-self: start; position: sticky; top: 96px; display: grid; gap: 0; }
.sp-intro h1 { font-size: clamp(2.75rem, 1.6rem + 3.6vw, 5rem); line-height: .9; letter-spacing: -.045em; }
.sp-chip { margin-top: 20px; justify-self: start; padding: 6px 12px; background: var(--mint-p); font-weight: 500; font-size: var(--s-small); }
.sp-steps { list-style: none; padding: 0; margin: 32px 0 24px; }
.sp-steps li { box-shadow: inset 0 2px 0 var(--hair); }
.sp-steps button { width: 100%; min-height: 48px; display: flex; justify-content: space-between; align-items: center; background: none; border: 0; padding: 0; text-align: left; color: var(--soft); font-weight: 500; }
.sp-steps button:disabled { cursor: default; }
.sp-steps .active button { color: var(--ink); font-weight: 800; }
.sp-steps .done button { color: var(--em-lit); }
.sp-intro a { color: var(--ink); }
.sp-card { grid-column: 6 / 13; background: #fff; padding: clamp(24px, 4vw, 56px); display: flex; flex-direction: column; min-height: 640px; }
.sp-count { margin-bottom: 10px; }
.sp-bar { height: 4px; background: var(--paper-2); }
.sp-bar span { display: block; height: 100%; background: var(--em); transition: width .4s var(--ease); }
.sp-stage { flex: 1; padding: 40px 0; }
.sp-q { border: 0; padding: 0; margin: 0; }
.sp-stage h2 { font-size: clamp(2rem, 1.4rem + 2vw, 3.25rem); max-width: 18ch; }
.sp-stage h2:focus { outline: none; }
.sp-help { margin-top: 16px; color: var(--soft); max-width: 48ch; }
.sp-area { display: block; margin-top: 28px; background: var(--paper); }
.sp-area:focus-within { outline: 3px solid var(--em); }
.sp-area textarea { display: block; width: 100%; min-height: 180px; border: 0; background: none; padding: 18px; resize: vertical; font-size: 1.125rem; line-height: 1.6; outline: none; }
.sp-meta { display: flex; justify-content: space-between; padding: 0 18px 12px; color: var(--soft); }
.sp-choices { display: grid; gap: 6px; margin-top: 28px; }
.sp-choices label { position: relative; display: grid; gap: 4px; padding: 16px 18px; background: var(--paper); cursor: pointer; transition: background-color .25s, color .25s; }
.sp-choices label:hover { background: var(--paper-2); }
.sp-choices label.on { background: var(--em); color: var(--bone); }
.sp-choices label.on small { color: rgba(244, 243, 236, .82); }
.sp-choices label:focus-within { outline: 3px solid var(--ink); outline-offset: 2px; }
.sp-choices input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.sp-choices strong { font-weight: 500; font-size: 1.0625rem; }
.sp-choices small { font-size: .9375rem; color: var(--soft); }
.sp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 28px; }
.sp-field { display: grid; gap: 8px; }
.sp-field > span { font-weight: 500; font-size: .9375rem; }
.sp-field small { font-weight: 400; color: var(--soft); }
.sp-field input { min-height: 52px; border: 0; background: var(--paper); padding: 0 14px; font-size: 1rem; }
.sp-field input:focus { outline: 3px solid var(--em); }
.sp-review { margin-top: 24px; }
.sp-review > div { padding: 14px 0; box-shadow: inset 0 2px 0 var(--hair); }
.sp-review dt { display: flex; justify-content: space-between; align-items: center; font-weight: 800; }
.sp-review dt button { min-height: 44px; background: none; border: 0; color: var(--em-lit); text-decoration: underline; font-weight: 500; }
.sp-review dd { color: var(--soft); overflow-wrap: anywhere; }
.sp-foot { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-top: 24px; box-shadow: inset 0 2px 0 var(--hair); }
.sp-back { min-height: 48px; background: none; border: 0; font-weight: 500; color: var(--soft); }
.sp-back:hover { color: var(--ink); }
.sp-error { margin-top: 16px; padding-left: 14px; box-shadow: inset 3px 0 0 #B3412C; }
@media (max-width: 900px) {
  .sp-intro, .sp-card { grid-column: 1 / -1; }
  .sp-intro { position: static; }
  .sp-steps { display: none; }
  .sp-card { min-height: 0; margin-top: 24px; }
  .sp-grid { grid-template-columns: 1fr; }
}
</style>
