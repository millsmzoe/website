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
  tuner.setAttribute("aria-valuetext", frequency.toFixed(1) + " FM, " + name);
  showPanels.forEach((panel, i) => panel.classList.toggle("tuned", i === found));
  return showPanels[found];
}

// Screen readers change the slider directly.
tuner.addEventListener("input", tune);

// Dragging and tapping, the same for mouse, finger and pen. Phones can't grab the slider's
// own invisible handle, so we follow the pointer ourselves.
let start; // where the current press began
let turning = false;

function follow(event) {
  const box = tuner.getBoundingClientRect();
  const share = (event.clientX - box.left) / box.width;
  tuner.value = Number(tuner.min) + share * (tuner.max - tuner.min);
  tune();
}

dial.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button) return;
  dial.setPointerCapture(event.pointerId);
  start = event;
  // A finger might be about to scroll the page, so wait to see which way it goes.
  turning = event.pointerType === "mouse";
  if (!turning) return;
  event.preventDefault();
  tuner.focus({ preventScroll: true });
  follow(event);
});
dial.addEventListener("pointermove", event => {
  if (!start || event.pointerId !== start.pointerId) return;
  const across = Math.abs(event.clientX - start.clientX);
  turning ||= across > 8 && across > Math.abs(event.clientY - start.clientY);
  if (turning) follow(event);
});
dial.addEventListener("pointerup", event => {
  if (!start || event.pointerId !== start.pointerId) return;
  const moved = Math.hypot(event.clientX - start.clientX, event.clientY - start.clientY);
  if (turning || moved <= 8) { // a drag or a tap
    follow(event);
    settle();
  }
  start = null;
});
// The browser took the touch over to scroll the page.
dial.addEventListener("pointercancel", () => { start = null; });

// Letting go of the dial (or pressing an arrow key) brings the tuned show into view.
function settle() {
  const panel = tune();
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (panel) panel.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
}
tuner.addEventListener("change", settle);

// Arrow keys jump straight to the next show in that direction.
tuner.addEventListener("keydown", event => {
  const direction = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[event.key];
  if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  const ahead = stations.filter(station => (station - tuner.valueAsNumber) * direction > 0.1);
  if (!ahead.length) return;
  tuner.value = direction > 0 ? Math.min(...ahead) : Math.max(...ahead);
  settle();
});

// Scrolling a mouse wheel or trackpad over the dial turns it. Ctrl + scroll still zooms the page.
dial.addEventListener("wheel", event => {
  if (event.ctrlKey) return;
  event.preventDefault();
  const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
  const pixels = delta * (event.deltaMode === 1 ? 33 : 1); // Firefox counts in lines
  tuner.value = tuner.valueAsNumber + pixels / 80;
  tune();
}, { passive: false });

// Start on the newest show.
tuner.value = stations.length ? stations[0] : 100;
tune();
