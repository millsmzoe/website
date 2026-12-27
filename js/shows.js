// Your radio shows. Each block below becomes its own panel on the radio page.
//
// TO ADD A SHOW: copy the template, paste it at the TOP of the list
// (just under "const shows = [") and fill it in.
//
//   {
//     title: "Name of this show",
//     date: "2027-01-15",              // year-month-day
//     description: "One or two sentences about it.",
//     artwork: "images/my-show.jpg",   // or "" for the cassette drawing
//     tracks: ["Artist - Song", "Artist - Song"],   // or [] for none
//     audioUrl: ""                     // public MP3 address from Cloudflare R2
//   },
//
const shows = [
  {
    title: "Show title",
    date: "",
    description: "What was this show about? Replace this with a sentence or two.",
    artwork: "",
    tracks: ["Artist - Song", "Artist - Song", "Artist - Song"],
    audioUrl: ""
  },
  {
    title: "Show title",
    date: "",
    description: "What was this show about? Replace this with a sentence or two.",
    artwork: "",
    tracks: ["Artist - Song", "Artist - Song", "Artist - Song"],
    audioUrl: ""
  }
];

// ---- You should not need to edit anything below this line. ----

function addElement(parent, tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  parent.appendChild(element);
  return element;
}

function formatDate(date) {
  if (!date) return "Date to be added";
  return new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric"
  });
}

// Builds the panel for one show.
function makeShow(show, number) {
  const panel = document.createElement("article");
  panel.className = "show";

  if (show.artwork) {
    const image = addElement(panel, "img", "show-art");
    image.src = show.artwork;
    image.alt = "";
  } else {
    const cassette = addElement(panel, "div", "show-art cassette");
    cassette.setAttribute("aria-hidden", "true");
    addElement(cassette, "span", "reel");
    addElement(cassette, "span", "reel");
  }

  addElement(panel, "p", "show-number", "Show " + String(number).padStart(2, "0"));
  addElement(panel, "h3", "", show.title);
  addElement(panel, "p", "show-date", formatDate(show.date));
  addElement(panel, "p", "", show.description);

  if (show.tracks && show.tracks.length > 0) {
    addElement(panel, "h4", "", "Tracklist");
    const list = addElement(panel, "ol", "tracks");
    show.tracks.forEach(track => addElement(list, "li", "", track));
  }

  const listen = addElement(panel, "div", "show-listen");
  if (show.audioUrl) {
    const player = addElement(listen, "audio");
    player.controls = true;
    player.preload = "none"; // don't download until someone presses play
    player.src = show.audioUrl;
    const link = addElement(listen, "a", "", "Download show");
    link.href = show.audioUrl;
    link.setAttribute("download", "");
  } else {
    addElement(listen, "p", "show-date", "Audio coming soon.");
  }
  return panel;
}

// Newest show is first in the list, so it gets the highest number.
const panels = () => shows.map((show, i) => makeShow(show, shows.length - i));

// The radio page shows every show.
const showList = document.getElementById("show-list");
if (showList) {
  showList.replaceChildren(...panels());
  if (shows.length === 0) addElement(showList, "p", "", "No shows yet.");
}

// The home page shows the two newest.
const latest = document.getElementById("latest-shows");
if (latest && shows.length > 0) {
  latest.replaceChildren(...panels().slice(0, 2));
}
