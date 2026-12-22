const STORAGE_KEY = "maplink-theme";
const LIGHT_CLASS = "light-theme";

const root = document.documentElement;
const toggle = document.querySelector<HTMLElement>(".js-theme-toggle");

// The saved theme is applied by an inline script in header.php, before first paint.
if (toggle) {
  const syncToggle = () => {
    toggle.setAttribute("aria-checked", String(!root.classList.contains(LIGHT_CLASS)));
  };

  toggle.addEventListener("click", () => {
    const isLight = root.classList.toggle(LIGHT_CLASS);
    syncToggle();
    try {
      localStorage.setItem(STORAGE_KEY, isLight ? "light" : "dark");
    } catch {
      // Storage unavailable: the choice only lasts for this page.
    }
  });

  syncToggle();
}
