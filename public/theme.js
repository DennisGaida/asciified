(() => {
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  const theme =
    saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.dataset.theme = theme;

  document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("theme");
    const label = () => {
      const dark = root.dataset.theme === "dark";
      btn.textContent = dark ? "☀" : "☾";
      btn.title = btn.ariaLabel = dark ? "Switch to light mode" : "Switch to dark mode";
    };
    btn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem("theme", root.dataset.theme);
      label();
    });
    label();
  });
})();
