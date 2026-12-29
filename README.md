# Portfolio website

A personal portfolio for a mechanical engineering with robotics student at the
University of Sussex, including ZoeOnZoe, a radio show on University Radio
Falmer.

Built with plain HTML, CSS and JavaScript, with no frameworks and no build step.
It is published with Cloudflare Workers: changes to `main` go live automatically.

The site is a work in progress: some text is still to be written. The radio page
lists each show's tracks and has no audio.

## See it on your computer
Download the repository and double-click `index.html`.

## Where things are
| To change | Edit |
| --- | --- |
| Page text | `index.html`, `radio.html`, `cv.html`, `projects.html`, `about.html`, `404.html` |
| Colours and layout (light and dark) | `css/style.css` |
| Radio shows (there is a template at the top) | `js/shows.js` |
| Kindle test page (at `/kindle`) | `kindle.html` |
| Kindle dashboard example, made-up content (at `/kindle-demo`) | `kindle-demo.html` |
| Photos and drawings | `images/` |
| CV PDF | `documents/cv.pdf` |
| Cloudflare settings | `wrangler.jsonc`, `.assetsignore` |

Search for `class="placeholder"` to find text still to be written. Audio files
never go in this repository.

## Credits
- Colours from the [Gruvbox](https://github.com/morhetz/gruvbox) palette.
- Fonts: Courier Prime, Special Elite, Shrikhand, Righteous, VT323 and Press Start 2P. Their licences are in `fonts/`.
