// Light and dark mode. Loaded in <head> so the right colours show straight away.
// Dark is the default; the visitor's choice is remembered on their device.
const root = document.documentElement;
root.classList.add("js");
try {
  if (localStorage.getItem("theme") === "light") root.dataset.theme = "light";
} catch (error) {} // storage can be blocked; the switch still works

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".theme");
  const show = () => button.setAttribute("aria-pressed", root.dataset.theme !== "light");
  show();
  button.addEventListener("click", () => {
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try { localStorage.setItem("theme", theme); } catch (error) {}
    show();
  });
});
