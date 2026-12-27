# Portfolio website

A personal portfolio for a mechanical engineering with robotics student at the
University of Sussex, including ZoeOnZoe, a radio show on University Radio
Falmer.

Built with plain HTML, CSS and JavaScript, with no frameworks and no build step.
It is published with Cloudflare Workers: changes to `main` go live automatically.

The site is a work in progress. Text in a dashed box still needs writing, and
the show audio is currently offline.

## Previews
Pushing any branch other than `main` publishes a preview copy of the site at
`https://<branch-name>-website.millz.workers.dev` (slashes become dashes).
The live site only changes when something is merged into `main`.
Preview links are public to anyone who has them.

## See it on your computer
Download the repository and double-click `index.html`.

## Where things are
| To change | Edit |
| --- | --- |
| Page text | `index.html`, `radio.html`, `cv.html`, `projects.html`, `about.html` |
| Colours and layout | `css/style.css` |
| Radio shows (there is a template at the top) | `js/shows.js` |
| Photos and drawings | `images/` |
| CV PDF | `documents/cv.pdf` |
| Cloudflare settings | `wrangler.jsonc`, `.assetsignore` |

Search for `class="placeholder"` to find text still to be written. Audio files
never go in this repository.

## Credits
- Colours from the [Gruvbox](https://github.com/morhetz/gruvbox) palette.
- Fonts: Courier Prime, Special Elite and Shrikhand. Their licences are in `fonts/`.
