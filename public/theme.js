// Loaded before the page is drawn, so a saved theme never flashes the wrong colours.
// With nothing saved, the site follows the device's own setting.
(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");

  const read = () => {
    try {
      return localStorage.getItem("theme");
    } catch {
      return null; // Storage can be blocked. The switch then lasts for this page only.
    }
  };

  const save = (theme) => {
    try {
      if (theme) localStorage.setItem("theme", theme);
      else localStorage.removeItem("theme");
    } catch {}
  };

  let chosen = read();
  const isDark = () => (chosen ? chosen === "dark" : system.matches);

  const apply = () => {
    if (chosen) root.dataset.theme = chosen;
    else delete root.dataset.theme;

    // The colour of the browser's own bar on phones.
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
      meta.dataset.media ??= meta.media;
      const matches = meta.dataset.media.includes("dark") === isDark();
      meta.media = chosen ? (matches ? "all" : "not all") : meta.dataset.media;
    }

    document.querySelector("[data-theme-switch]")?.setAttribute("aria-pressed", String(isDark()));
  };

  apply();
  system.addEventListener("change", apply);

  // Keeps other open tabs in step.
  addEventListener("storage", (event) => {
    if (event.key !== "theme" && event.key !== null) return;
    chosen = read();
    apply();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("[data-theme-switch]");
    button.hidden = false;
    apply();
    button.addEventListener("click", () => {
      const next = isDark() ? "light" : "dark";
      // Choosing what the device already uses goes back to following it.
      chosen = (next === "dark") === system.matches ? null : next;
      save(chosen);
      apply();
    });
  });
})();
