export function initField(field: HTMLElement, reduce: MediaQueryList) {
  const toggle = field.querySelector<HTMLButtonElement>(".symbol-toggle")!;
  const scene = field.querySelector<HTMLElement>(".symbol-scene")!;
  let paused = false;
  let visible = true;
  let lastSpark = 0;
  function sync() {
    const still = paused || reduce.matches || !visible || document.hidden;
    field.toggleAttribute("data-still", still);
    toggle.hidden = reduce.matches;
    toggle.setAttribute("aria-pressed", String(paused));
    toggle.textContent = paused ? "Resume motion" : "Pause motion";
    if (still) {
      scene.style.removeProperty("transform");
      field.querySelectorAll(".field-spark").forEach((spark) => spark.remove());
    }
  }
  function respond(event: PointerEvent) {
    if (
      field.hasAttribute("data-still") ||
      toggle.contains(event.target as Node)
    )
      return;
    const box = field.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    scene.style.transform =
      "translate(" +
      (x / box.width - 0.5) * 12 +
      "px," +
      (y / box.height - 0.5) * 12 +
      "px)";
    if (performance.now() - lastSpark < 55) return;
    lastSpark = performance.now();
    const spark = document.createElement("i");
    spark.className = "field-spark";
    spark.setAttribute("aria-hidden", "true");
    spark.style.left = x + "px";
    spark.style.top = y + "px";
    field.appendChild(spark);
    spark.addEventListener("animationend", () => spark.remove(), {
      once: true,
    });
  }
  field.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") respond(e);
  });
  field.addEventListener("pointerup", respond);
  field.addEventListener("pointerleave", () =>
    scene.style.removeProperty("transform"),
  );
  toggle.addEventListener("click", () => {
    paused = !paused;
    sync();
  });
  reduce.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  if ("IntersectionObserver" in window)
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }).observe(field);
  sync();
}
