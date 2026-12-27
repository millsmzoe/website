// The radio page's tuning dial. Each show is a station; tuning to one lights up its panel.
// Uses "shows" from shows.js, so load that first.
const dial = document.querySelector(".dial");
const tuner = dial.querySelector("input");
const needle = dial.querySelector(".dial-needle");
const sign = dial.querySelector(".dial-sign");
const showPanels = document.querySelectorAll("#show-list .show");

const position = frequency => ((frequency - tuner.min) / (tuner.max - tuner.min)) * 100 + "%";

// Spread the stations between 88 and 108, oldest on the left. shows[0] is the newest.
const stations = shows.map((show, i) =>
  Math.round((88 + (20 * (shows.length - i - 0.5)) / shows.length) * 2) / 2);

stations.forEach(frequency => {
  const dot = document.createElement("span");
  dot.className = "station";
  dot.style.left = position(frequency);
  dot.setAttribute("aria-hidden", "true");
  tuner.before(dot);
});

// Returns the panel now tuned in, if any.
function tune() {
  const frequency = tuner.valueAsNumber;
  // shortcut: with more than about 10 shows the stations overlap; give the dial pages then.
  const found = stations.findIndex(station => Math.abs(station - frequency) <= 1);
  const name = found < 0 ? "Static" : shows[found].title;

  needle.style.left = position(frequency);
  const rightHalf = frequency > 98;
  sign.style.left = rightHalf ? "auto" : position(frequency);
  sign.style.right = rightHalf ? 100 - parseFloat(position(frequency)) + "%" : "auto";
  sign.textContent = name;
  tuner.setAttribute("aria-valuetext", frequency + " FM, " + name);
  showPanels.forEach((panel, i) => panel.classList.toggle("tuned", i === found));
  return showPanels[found];
}

tuner.addEventListener("input", tune);

// Letting go (or pressing an arrow key) brings the tuned show into view.
tuner.addEventListener("change", () => {
  const panel = tune();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (panel) panel.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
});

// Scrolling over the dial turns it. Ctrl + scroll still zooms the page.
let scrolled = 0;
dial.addEventListener("wheel", event => {
  if (event.ctrlKey) return;
  event.preventDefault();
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  scrolled += delta * (event.deltaMode === 1 ? 33 : 1); // Firefox counts in lines
  const steps = Math.trunc(scrolled / 40);
  scrolled -= steps * 40;
  if (steps) {
    tuner.stepUp(steps);
    tune();
  }
}, { passive: false });

// Start on the newest show.
tuner.value = stations.length ? stations[0] : 100;
tune();
