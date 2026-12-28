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
    title: "Sinéad O'Connor & RSD",
    date: "2026-04-15",
    description: "A welcome-back show. I start with Sinéad O'Connor, then follow Nothing Compares 2 U to the man who wrote it, Prince. Prince was a huge Joni Mitchell fan, and Joni wrote Coyote while touring with Bob Dylan's Rolling Thunder Revue, so there we are. After that: the records I'm hoping to grab on Record Store Day, and a few friends on the mic.",
    artwork: "",
    tracks: [
      "Pearl Brothers - Ikasuze! Positive Thinking",
      "Sinéad O'Connor - Mandinka",
      "Sinéad O'Connor - Nothing Compares 2 U",
      "Prince - When Doves Cry",
      "Prince - Paisley Park",
      "Joni Mitchell - A Case of You",
      "Joni Mitchell - Coyote",
      "Bob Dylan - Tonight I'll Be Staying Here with You (live, Rolling Thunder)",
      "Peter Gabriel - Sledgehammer",
      "Sophie Ellis-Bextor - Murder on the Dancefloor",
      "Charli xcx - party 4 u"
    ]
  },
  {
    title: "Evangelion",
    date: "2026-03-18",
    description: "My favourite anime of all time, linked back to Bob. We go from the Evangelion soundtrack to Hikaru Utada, on to Charlie Puth, then to Marvin Gaye and What's Going On, and finally The Times They Are a-Changin'. The second half is what I've had on repeat lately, from Nujabes to George Harrison and B.B. King.",
    artwork: "",
    tracks: [
      "Shiro Sagisu - Misato",
      "Hikaru Utada - One Last Kiss",
      "Hikaru Utada - Automatic",
      "Charlie Puth & Hikaru Utada - Home",
      "Charlie Puth - Attention",
      "Charlie Puth - Marvin Gaye (feat. Meghan Trainor)",
      "Marvin Gaye - What's Going On",
      "Bob Dylan - The Times They Are a-Changin'",
      "John Lennon - I Know (I Know)",
      "Nujabes - Luv(sic) Part 2 (feat. Shing02)",
      "George Harrison - Any Road",
      "B.B. King - How Blue Can You Get?"
    ]
  },
  {
    title: "Cillian Murphy & Jim Croce",
    date: "2026-03-11",
    description: "The one where my brain went blank. Cillian Murphy leads to Oppenheimer, Christopher Nolan and Robert Pattinson, then Twilight, Radiohead and, via a very homesick alien, Subterranean Homesick Blues. The second half belongs to Jim Croce: a student DJ like me, who wrote beautifully about ordinary life.",
    artwork: "",
    tracks: [
      "Ludwig Göransson - Can You Hear the Music",
      "Muse - Supermassive Black Hole",
      "Radiohead - 15 Step",
      "Radiohead - The National Anthem",
      "Radiohead - Subterranean Homesick Alien",
      "Bob Dylan - Subterranean Homesick Blues",
      "Bob Dylan - Not Dark Yet",
      "Jim Croce - Operator (That's Not the Way It Feels)",
      "Jim Croce - Thursday",
      "Jim Croce - Time in a Bottle",
      "Jim Croce - Steel Rail Blues",
      "Jim Croce - New York's Not My Home",
      "Jim Croce - Age"
    ]
  },
  {
    title: "Harry Styles & Boogie Music",
    date: "2026-03-04",
    description: "Harry Styles, famously of One Direction, gets linked to Bob Dylan by way of David Bowie, who wrote a whole song for Bob. Then we get jamming: a second half of songs you just want to dance to, from Madonna to Elvis (it really is murder on the dance floor when Elvis is on).",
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
    description: "We're not massive Stranger Things fans, but here we are. Finn Wolfhard leads to his favourite Beatle, George Harrison (on George's birthday, no less), and George leads straight to Bob. Then a mini documentary on the Wilburys, featuring some technical difficulties and far too much talking while the songs refused to play.",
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
    description: "Chappell Roan sang backing vocals for Olivia Rodrigo, Olivia has a song on a Hunger Games soundtrack, and Rachel Zegler listened to Joan Baez singing Don't Think Twice to get into character for that film. Hello, Bob. Then on to Simon and Garfunkel, two of my favourites, and their complicated friendship with Dylan.",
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
    description: "Starting from the song that gave ZoeOnZoe its name, we go from Geese to New Radicals, whose lyrics lead to Courtney Love, then Nirvana and John Lennon. Lennon sings that he doesn't believe in Zimmerman, which is Bob Dylan's real name. Job done, with time left for some Taylor Swift and Tangled Up in Blue.",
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

// A hand-drawn star: a filled shape, then a looser second pen stroke round it.
const starArt = `<svg viewBox="0 0 200 200" aria-hidden="true">
<path class="fill" d="M99 6Q117 27 139 50Q166 61 195 73Q180 100 162 126Q163 154 158 186Q128 180 101 172Q72 179 41 185Q41 155 36 126Q19 101 5 75Q33 63 61 50Q79 29 99 6Z"/>
<path d="M95 13Q120 30 136 55Q169 60 190 79Q173 101 167 124Q158 157 161 180Q130 183 98 167Q74 184 46 180Q37 154 42 122Q24 98 10 70Q38 66 58 53Q84 33 104 10"/>
</svg>`;

// The "Read more" button and the star-shaped pop-up holding the description.
function addDescription(panel, show) {
  const button = addElement(panel, "button", "button read-more", "Read more \u2605");
  button.type = "button";
  button.setAttribute("aria-haspopup", "dialog");

  const popup = addElement(panel, "dialog", "star-popup");
  popup.setAttribute("aria-label", "About " + show.title);
  popup.innerHTML = starArt; // fixed drawing above; show text is added with textContent
  const note = addElement(popup, "div", "star-note");
  addElement(note, "p", "", show.description);
  const close = addElement(note, "button", "star-close", "close \u00d7");
  close.type = "button";

  // Peel the sticker off first, then really close. With animations off, close at once.
  const peel = () => {
    popup.classList.add("closing");
    if (!popup.getAnimations().length) popup.close();
  };
  button.addEventListener("click", () => popup.showModal());
  close.addEventListener("click", peel);
  popup.addEventListener("click", event => { if (!note.contains(event.target)) peel(); });
  popup.addEventListener("cancel", event => { event.preventDefault(); peel(); }); // Esc key
  popup.addEventListener("animationend", () => { if (popup.classList.contains("closing")) popup.close(); });
  popup.addEventListener("close", () => popup.classList.remove("closing"));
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
  if (show.description) addDescription(panel, show);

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
