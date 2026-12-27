// Code shared by every page.

// Keep the year in the footer up to date.
document.getElementById("year").textContent = new Date().getFullYear();

// Today's date in the header. Checked every minute so it changes at midnight.
function showDate() {
  const now = new Date();
  const element = document.querySelector("time.meta");
  element.dateTime = now.toLocaleDateString("en-CA"); // year-month-day
  element.textContent = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
showDate();
setInterval(showDate, 60000);

// Tell the CSS where the background stars should be. After a scroll they glide on
// and ease to a stop, instead of moving in lockstep with the page.
let starsAt = window.scrollY;
let lastFrame = 0; // 0 means the stars are at rest

function driftStars(now) {
  const step = 1 - Math.exp((lastFrame - now) / 500); // 500ms: bigger drifts longer
  starsAt += (window.scrollY - starsAt) * step;
  lastFrame = now;
  if (Math.abs(window.scrollY - starsAt) < 0.5) {
    starsAt = window.scrollY;
    lastFrame = 0;
  } else {
    requestAnimationFrame(driftStars);
  }
  document.documentElement.style.setProperty("--scroll", starsAt);
}

addEventListener("scroll", () => {
  if (lastFrame) return; // already drifting
  lastFrame = performance.now();
  requestAnimationFrame(driftStars);
}, { passive: true });
document.documentElement.style.setProperty("--scroll", starsAt);
