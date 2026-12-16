// Background video: honour reduced-motion and provide a pause control (WCAG 2.2.2).
(() => {
  const video = document.querySelector(".hero__video");
  const toggle = document.querySelector(".hero__toggle");
  if (!video || !toggle) return;

  const label = toggle.querySelector(".visually-hidden");
  const setPaused = (paused) => {
    paused ? video.pause() : video.play().catch(() => {});
    toggle.setAttribute("aria-pressed", String(paused));
    label.textContent = paused ? "Pornește animația de fundal" : "Oprește animația de fundal";
  };

  toggle.hidden = false;
  toggle.addEventListener("click", () => setPaused(!video.paused));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
})();
