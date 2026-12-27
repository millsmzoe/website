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
//     tracks: ["Artist - Song", "Artist - Song"]    // or [] for none
//   },

const shows = [
  {
    title: "Harry Styles & Boogie Music",
    date: "2026-03-04",
    description: "",
    artwork: "",
    tracks: [
      "MONOGATARI Series - Sutekimeppou",
      "Harry Styles - As It Was",
      "Harry Styles - Aperture",
      "David Bowie - I'm Afraid of Americans",
      "David Bowie - Changes",
      "David Bowie - Song for Bob Dylan",
      "Bob Dylan - Gotta Serve Somebody",
      "Madonna - Into the Groove",
      "Edison Lighthouse - Love Grows (Where My Rosemary Goes)",
      "Bob Dylan - Country Pie",
      "Elvis Presley - Burning Love",
      "Sophie Ellis-Bextor - Murder on the Dancefloor",
      "Chuck Berry - You Never Can Tell",
      "A Flock of Seagulls - I Ran (So Far Away)",
      "David Bowie - Let's Dance"
    ]
  },
  {
    title: "Stranger Things & The Travelling Wilburys",
    date: "2026-02-25",
    description: "",
    artwork: "",
    tracks: [
      "Pulp - Something Changed",
      "Diana Ross - Upside Down",
      "Finn Wolfhard - Objection!",
      "Finn Wolfhard - Everytown There's a Darling",
      "George Harrison - Run of the Mill",
      "George Harrison - If Not for You",
      "Bob Dylan - The Man in Me",
      "The Traveling Wilburys - Wilbury Twist",
      "Roy Orbison - You Got It",
      "The Traveling Wilburys - Handle With Care",
      "Tom Petty - Free Fallin'",
      "The Traveling Wilburys - End of the Line",
      "The Jam - That's Entertainment"
    ]
  },
  {
    title: "Chappell Roan & Simon and Garfunkel",
    date: "2026-02-18",
    description: "",
    artwork: "",
    tracks: [
      "Chappell Roan - The Subway",
      "Chappell Roan - Pink Pony Club",
      "Olivia Rodrigo - brutal",
      "Olivia Rodrigo - Can't Catch Me Now",
      "Rachel Zegler - The Ballad of Lucy Gray Baird",
      "Joan Baez - Don't Think Twice, It's All Right",
      "Joan Baez - Daddy, You Been on My Mind",
      "Bob Dylan - Honey, Just Allow Me One More Chance",
      "Bob Dylan - Three Angels",
      "Simon & Garfunkel - Homeward Bound",
      "Bob Dylan - Rainy Day Women #12 & 35",
      "Simon & Garfunkel - A Simple Desultory Philippic (Or How I Was Robert McNamara'd into Submission)",
      "Bob Dylan - The Boxer",
      "Bob Dylan - House of the Rising Sun (informal recording)",
      "Charli xcx - Chains of Love"
    ]
  },
  {
    title: "Geese",
    date: "2026-02-11",
    description: "",
    artwork: "",
    tracks: [
      "Bob Dylan - One of Us Must Know (Sooner or Later)",
      "Geese - 100 Horses",
      "Geese - Crusades",
      "New Radicals - You Get What You Give",
      "Hole - Celebrity Skin",
      "Nirvana - Heart-Shaped Box",
      "Nirvana - The Man Who Sold the World (MTV Unplugged)",
      "Nirvana - Drain You",
      "John Lennon - Watching the Wheels",
      "John Lennon - God",
      "Bob Dylan - Positively 4th Street",
      "Taylor Swift - All Too Well (10 Minute Version)",
      "Bob Dylan - Tangled Up in Blue (live, Rolling Thunder 1975)"
    ]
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
  if (show.description) addElement(panel, "p", "", show.description);

  if (show.tracks && show.tracks.length > 0) {
    addElement(panel, "h4", "", "Tracklist");
    const list = addElement(panel, "ol", "tracks");
    show.tracks.forEach(track => addElement(list, "li", "", track));
  }

  return panel;
}

// Newest show is first in the list, so it gets the highest number.
const panels = shows.map((show, i) => makeShow(show, shows.length - i));

// The radio page shows every show.
const showList = document.getElementById("show-list");
if (showList) {
  showList.replaceChildren(...panels);
  if (shows.length === 0) addElement(showList, "p", "", "No shows yet.");
}
