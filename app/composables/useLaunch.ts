import { launch, isLaunched } from "~~/content/products";

/** Countdown to the Hams launch. `out` comes from the server render (so the
 *  page hydrates without a mismatch) and is corrected once mounted; the
 *  numbers stay empty until then, so a prerendered page never shows a
 *  countdown frozen at build time. */
/** Just whether Hams is out: no timer. Shared with useLaunch(), which keeps it current. */
export const useLaunched = () => useState("hams-launched", () => isLaunched());

export function useLaunch() {
  const out = useLaunched();
  const t = reactive({ ready: false, days: 0, hours: 0, minutes: 0, seconds: 0 });
  const target = Date.parse(launch.at);
  let id: ReturnType<typeof setInterval> | undefined;

  function tick() {
    const left = Math.max(0, target - Date.now());
    out.value = left === 0;
    t.days = Math.floor(left / 86_400_000);
    t.hours = Math.floor(left / 3_600_000) % 24;
    t.minutes = Math.floor(left / 60_000) % 60;
    t.seconds = Math.floor(left / 1000) % 60;
    t.ready = true;
    if (out.value) clearInterval(id);
  }

  onMounted(() => { tick(); if (!out.value) id = setInterval(tick, 1000); });
  onBeforeUnmount(() => clearInterval(id));
  return { out, t, launch };
}
