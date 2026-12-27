// Your radio episodes. To add one, copy a { ... } block, paste it at the TOP
// of the list and change the details. Put a comma between blocks.
//
//   date      written as "YYYY-MM-DD", for example "2027-01-15"
//   audioUrl  the public address of the MP3 in Cloudflare R2.
//             Leave it as "" until you have one.
const episodes = [
  {
    title: "Placeholder episode",
    date: "",
    description: "This is an example. Replace it with a real episode.",
    audioUrl: ""
  }
];

// ---- You should not need to edit anything below this line. ----

function addText(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.appendChild(element);
  return element;
}

function formatDate(date) {
  if (!date) return "Date to be added";
  return new Date(date + "T12:00:00").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric"
  });
}

function makeEpisodeCard(episode) {
  const card = document.createElement("article");
  card.className = "card episode";
  addText(card, "h3", episode.title);
  addText(card, "p", formatDate(episode.date), "episode-date");
  addText(card, "p", episode.description);

  if (episode.audioUrl) {
    const player = document.createElement("audio");
    player.controls = true;
    player.preload = "none"; // don't download until someone presses play
    player.src = episode.audioUrl;
    card.appendChild(player);

    const link = addText(card, "a", "Download episode");
    link.href = episode.audioUrl;
    link.setAttribute("download", "");
  } else {
    addText(card, "p", "Audio coming soon.", "episode-date");
  }
  return card;
}

// The radio page shows every episode.
const list = document.getElementById("episode-list");
if (list) {
  list.replaceChildren(...episodes.map(makeEpisodeCard));
  if (episodes.length === 0) addText(list, "p", "No episodes yet.");
}

// The home page shows the first one in the list.
const latest = document.getElementById("latest-episode");
if (latest && episodes.length > 0) {
  latest.replaceChildren(makeEpisodeCard(episodes[0]));
}
