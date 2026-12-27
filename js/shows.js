// Your radio shows. Each block below becomes its own panel on the radio page.
//
// TO ADD A SHOW: copy the template, paste it at the TOP of the list
// (just under "const shows = [") and fill it in.
//
//   {
//     title: "Name of this show",
//     date: "2027-01-15",              // year-month-day
//     description: "One or two sentences about it.",
//     artwork: "images/my-show.jpg",   // or "" for the vinyl drawing
//     tracks: ["Artist - Song", "Artist - Song"],   // or [] for none
//     audioUrl: audioFolder + "my-show.mp3"
//   },
//
// Where the MP3 files live: the public address of your Cloudflare R2 bucket.
const audioFolder = "https://pub-476521ef06c24b768f1c4be89c35d287.r2.dev/";

// The audio is offline while music licensing is checked. To bring it back,
// change false to true AND turn on public access for the R2 bucket again.
const audioOnline = false;
const showPage = "https://www.urfonline.com/shows/8aafa3d6-b21f-4fda-ba0c-3cb4ecbc84f4";

const shows = [
  {
    title: "Harry",
    date: "2026-03-04",
    description: "Description to come.",
    artwork: "",
    tracks: [],
    audioUrl: audioFolder + "4_3_26_harry_trimmed.mp3"
  },
  {
    title: "Stranger",
    date: "2026-02-25",
    description: "Description to come.",
    artwork: "",
    tracks: [],
    audioUrl: audioFolder + "25_2_26_stranger_trimmed.mp3"
  },
  {
    title: "Chappel",
    date: "2026-02-18",
    description: "Description to come.",
    artwork: "",
    tracks: [],
    audioUrl: audioFolder + "18_2_25_chappel_trimmed.mp3"
  },
  {
    title: "Geese",
    date: "2026-02-11",
    description: "Description to come.",
    artwork: "",
    tracks: [],
    audioUrl: audioFolder + "11_2_26_geese_trimmed.mp3"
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

// The record shown when a show has no artwork. The @ signs are the coloured label.
const vinylArt = `
            #########
        #####:::::::#####
     ####:.....:::.....:####
   ###::..::::.....::::..::###
  ###:.:::....:::::....:::.:###
 ##:..::...:::::::::::...::..:##
###:.::..:::   @@@   :::..::.:###
##:..:..:::  @@@@@@@  :::..:..:##
##:.::..::: @@@@O@@@@ :::..::.:##
##:..:..:::  @@@@@@@  :::..:..:##
###:.::..:::   @@@   :::..::.:###
 ##:..::...:::::::::::...::..:##
  ###:.:::....:::::....:::.:###
   ###::..::::.....::::..::###
     ####:.....:::.....:####
        #####:::::::#####
            #########
`.slice(1, -1);

function addVinyl(parent) {
  const record = addElement(parent, "pre", "show-art vinyl");
  record.setAttribute("aria-hidden", "true");
  vinylArt.split(/(@[@O]*@)/).forEach((part, i) => {
    if (i % 2) addElement(record, "span", "label", part);
    else record.append(part);
  });
}

// A play button, progress bar and time, coloured to match the show.
function formatTime(seconds) {
  const whole = Math.floor(seconds || 0);
  return Math.floor(whole / 60) + ":" + String(whole % 60).padStart(2, "0");
}

function makePlayer(show) {
  const player = document.createElement("div");
  player.className = "player";

  const audio = addElement(player, "audio");
  audio.preload = "metadata"; // only fetch the length until someone presses play
  audio.src = show.audioUrl;

  const button = addElement(player, "button", "play");
  button.type = "button";
  const setPlaying = playing => {
    button.classList.toggle("playing", playing);
    button.setAttribute("aria-label", (playing ? "Pause " : "Play ") + show.title);
  };
  setPlaying(false);

  const bar = addElement(player, "input", "seek");
  bar.type = "range";
  bar.min = 0;
  bar.max = 100;
  bar.step = "any";
  bar.value = 0;
  bar.setAttribute("aria-label", "Position in " + show.title);

  const time = addElement(player, "span", "time", "0:00");

  const update = () => {
    const length = audio.duration || 0;
    const done = length ? (audio.currentTime / length) * 100 : 0;
    bar.value = done;
    bar.style.setProperty("--done", done + "%");
    time.textContent = formatTime(audio.currentTime) + (length ? " / " + formatTime(length) : "");
  };

  button.addEventListener("click", () => {
    if (!audio.paused) return audio.pause();
    // Only one show plays at a time.
    document.querySelectorAll(".player audio").forEach(other => other.pause());
    audio.play().catch(() => { time.textContent = "Audio unavailable"; });
  });
  bar.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (bar.value / 100) * audio.duration;
  });
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("loadedmetadata", update);
  audio.addEventListener("timeupdate", update);
  audio.addEventListener("error", () => { time.textContent = "Audio unavailable"; });
  return player;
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
    addVinyl(panel);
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
  if (!audioOnline) {
    addElement(listen, "p", "show-date", "Audio is offline for now.");
    const link = addElement(listen, "a", "", "Show page on URF");
    link.href = showPage;
  } else if (show.audioUrl) {
    listen.appendChild(makePlayer(show));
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
