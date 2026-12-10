/** The time in Kerala, ticking once a second. Empty until mounted, so a
 *  prerendered page never shows the time it was built at. */
export function useKeralaTime() {
  const t = reactive({ ready: false, hour: "", minute: "", ap: "", day: "", second: 0, local: "", same: false });
  let id: ReturnType<typeof setInterval> | undefined;

  function tick() {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).formatToParts(now);
    const get = (type: string) => parts.find(p => p.type === type)?.value ?? "";
    t.hour = get("hour");
    t.minute = get("minute");
    t.second = Number(get("second"));
    t.ap = get("dayPeriod").toLowerCase();
    t.day = new Intl.DateTimeFormat("en-GB", { weekday: "long", timeZone: "Asia/Kolkata" }).format(now);
    t.local = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(now);
    t.same = -now.getTimezoneOffset() === 330;
    t.ready = true;
  }

  onMounted(() => { tick(); id = setInterval(tick, 1000); });
  onBeforeUnmount(() => clearInterval(id));
  return t;
}
