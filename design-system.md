# will-ward.com design system

Read this before changing anything on the site. Every colour, font and size on the pages comes from the tokens at the top of `src/styles/site.css`.

## Direction

**The straight answer.** A dark, calm letterhead from a guy who tells you the price before he touches anything. Giant plain sentences in Will's own words, the prices huge, one orange block per page that says where to look. Very few things on screen, one orange.

Why it fits: his line is "I give you a straight answer on what's wrong and what it'll cost before I touch anything", so the prices are the design. It is the opposite of the old site (light blue-grey, grid background, typing line, sliding reviews). It follows the four sites he liked: dark and calm, giant confident type, one pill button, one warm accent, facts in a mono font.

Three kinds of readers, one page each: business owners (Websites), neighbours with a broken computer (Computer help), colleges (About).

## Colors

| Token | Hex | Used for |
|---|---|---|
| `--bg` | `#131110` | page, warm near-black |
| `--raised` | `#1D1A17` | form fields, tiles, price blocks, the reviews band |
| `--line` | `#3B352F` | the line under the header and above the footer, and About's one lined list |
| `--field` | `#8C8173` | form field borders (3:1 on the page) |
| `--text` | `#F4EDE2` | all main text, cream (16:1 on the page) |
| `--soft` | `#B8AE9F` | second-level text (8:1 on the page) |
| `--hot` | `#FF6B1F` | the one accent: second half of a headline, Text button, link underlines, focus ring (6.6:1 on the page) |
| `--on-hot` | `#131110` | text on the orange button |

No gradients, no glows, no shadows, no second accent. Dark only, no light/dark switch.

## Typography

| Role | Font | Settings |
|---|---|---|
| Headlines, row names, the name in the header | Libre Franklin, one fixed cut | weight 800, line height 0.98 to 1.05, letter spacing -0.015em |
| Reading text, buttons, form | Public Sans (variable) | 400, 600 for buttons and labels |
| Facts: prices, phone, town, dates, counts, names under reviews | JetBrains Mono | 400 and 500 |

All three are self-hosted (SIL Open Font License, from Google Fonts).

- The headline font is **inside every page** (`src/fonts/libre-franklin-800.woff2`, pulled in with `?inline` in `site.css`). A headline in a stand-in font wraps onto more lines, so when the real font arrived late the whole page jumped. Now it can't arrive late. Only weight 800 exists in that file: a headline in any other weight needs a new cut. Changed from Bricolage Grotesque 2026-12-21 (Will: looked too AI).
- Public Sans and JetBrains Mono are files in `public/fonts/`. Public Sans is preloaded.

Scale (phone to desktop):

- h1: `clamp(2.5rem, 11.5vw, 5.75rem)` (36px on 320px-wide phones, smaller on a sideways phone)
- h2: `clamp(2rem, 8.5vw, 4rem)`
- row name: `clamp(1.5rem, 6vw, 2.25rem)`
- lead: `clamp(1.125rem, 4.4vw, 1.375rem)`
- body: `1.0625rem` (17px), line height 1.55
- small and mono: `0.9375rem` to `1rem`. Nothing under 15px, except the town in the header (14px on 320px-wide phones).
- Any words inside a paragraph, list item or quote that runs past one line are 16px or more. That is why the name under a review is `1rem`.
- Paragraphs use `text-wrap: pretty`, headlines `balance`, so no word sits alone on a last line.
- h2 lines are at most `24ch` wide. `.own-line` puts the second sentence of a headline on its own line, `.nb` keeps two words together ("custom-coded", "5-star", "within a day.").
- On a computer the left 7 columns get narrow between 900 and about 1240px wide, so there h2 is `clamp(3rem, 5.2vw, 4rem)` and a first-screen headline beside a photo is `clamp(4rem, 7.4vw, 5.75rem)`. That keeps "Computer repair / in Mount Pleasant." on two lines.

Rules: sentence case everywhere, never all caps. The first headline turns orange halfway (`<span class="hot">`) on the three pages that sell something: Home, Websites and Computer help. About, Contact and the lost page are one colour. Never more than once per page. Links inside text are cream with a dashed orange underline.

## Spacing and shape

- Page edge: `clamp(1.25rem, 5vw, 3rem)`, max width `72rem`.
- Between parts of a page: `clamp(3.5rem, 12vw, 7rem)`.
- Rows: `1.125rem` above and below, 1px hairline on top.
- Buttons are pills (`999px`), 48px tall. Form fields `0.75rem` corners. The photo, tiles and price blocks `1rem` corners.
- Every tappable thing is at least 44 by 44px.
- The hairlines under the header and above the footer run edge to edge. Row hairlines stay inside the column.

## Layout pieces

Will, 2026-12-18: "The lines in between stuff is too repetitive for me, nothing really stands out here." Every list used to be the same hairline row (13 of them on 6 pages). Now each kind of thing has its own piece, all in the same colours and fonts, and **every page has one thing that stands out** (an orange block or the raised reviews band). **At most one lined list a page.** Check `not-samey` in `checks/run.sh` fails a page that breaks either rule.

- **Tiles** (`.tiles`, `.tile`): a big raised block you tap, name in the headline font, fact in mono, arrow. The first one is orange (`.tile-hot`). Home's first screen (Websites orange, Computer help, Marketing) and Contact (Text orange, Call, Email). Two or three across on a computer.
- **Price blocks** (`.prices`, `.price-box`): the price huge in the headline font. Standard, the "Most popular" one, is orange (`.price-hot`). Home shows the short line, Websites the full list. The Care Plan is one sentence under them (`.addon`), not a fourth block.
- **Steps** (`.steps`): a real order, so big orange numbers 1 2 3 over each step. Websites only. Three across on a computer.
- **Columns** (`.cols`): services, a name and a sentence, no box and no line, so the blocks around them stand out. Home and Computer help. Three across on a computer.
- **The reviews band** (`.part.band`): the reviews part sits on the raised colour edge to edge. The first review is big with a giant orange quote mark (`.quote-big`), the rest smaller beside each other (`.quotes`). `src/components/Reviews.astro`, stars in `Stars.astro`. Home, Computer help, About.
- **Posts** (`.phone`, `.post`): a job photo shown the way it would look posted, cream paper with the app's name and a caption. Marketing only. The captions are examples and the page says so. No made-up likes, stars or client names.
- **Proof** (`.proof`): Marketing's one orange block, the view count huge beside a frame of the real Short.
- **Chips** (`.chips`): pill links in a line. About's "Where to find me".
- **The row** (`.rows`, `.row`): a big name on the left, a fact in mono on the right, a sentence, a hairline between lines. Only About's "What I've done so far" and the lost page's list of pages.

Every part of a page is one giant sentence (h2), an optional short lead, then one of those pieces. A quiet line (`.say`) or one link onward (`.more`) goes right under the lead, before the piece, never after a grid of columns: under a grid it sits under the first column only and reads as part of that one (Will, 2026-12-18: "hard to tell what goes where"). Something that belongs to the whole grid after it is a strip as wide as the grid (`.addon`).

No icon grids, no stat row, no carousels.

On a phone everything is one column. On a computer (900px and up) the headline and its lead stay stacked, the lead right under its own headline, never beside it (side by side, Will couldn't tell what went with what, 2026-12-18; check `groups-clear`). Only a photo goes beside the words, in 7 + 5 columns (`.split`). Every piece and the note form run the full width under them.

On a computer a row is three columns (4 + 6 + 2): name, sentence, fact. A row with no fact lets its sentence run into the third column (`.row-name + .row-say`), so a last word never sits alone on a line beside empty space.

On a computer a row that is a link (`a.row`) keeps its fact in the middle column, right next to the name, with the arrow at the far right. A fact at the far right of a wide screen was a screen away from its label. The arrow is always in the third column, also when the row has no fact (the lost page).

The note form on a computer uses the same 7 + 5: the one-line boxes (name, email, phone, business) in the left 7, the message box and Send it in the right 5, and the message box grows so both sides end on the same line. It is two plain `<div>`s inside the form (`.form-note` is the right one). On a phone they are simply one column in the same order.

## Fixed pieces on every page

- Header: small round photo + "Will Ward" (goes home), "Mount Pleasant, SC" in mono, then Websites, Computer help, Marketing, About (the smallest iPhone drops About, it is in the footer). On a computer a Contact pill sits at the right. The page you are on has an orange line under its name, and on Contact the pill's outline turns orange.
- Bar stuck to the bottom on phones and tablets (under 900px): Call (outline) and Text me (orange, almost twice as wide). It leaves room for the iPhone home line. The text message is prefilled per page.
- The bar is a named region ("Call or text") and the page has `scroll-padding-bottom` the height of the bar, so a link reached with the Tab key is never hidden under it. Keep both if the bar changes height (`--bar`).
- The bar never hides by how far the page is scrolled: check `call-anywhere` wants Call or Text one tap away at every spot of every page, because his customers reach him from iPhones. It hides in one case only, while someone is typing in the note form (`body:has(.form:focus-within) .bar`), so it can't sit on the boxes or on Send it. It comes back when the box loses the cursor: Done on the iPhone keyboard, a tap outside the form in Chrome (in Safari's engine a tap on plain page leaves the cursor where it is), or Send it. The form's script takes the cursor out of the box on send, because an iPhone otherwise keeps the keyboard up over the answer ("Sent." or "That didn't send. Text or call me...") and the bar stays away at the one moment the page tells people to text or call. `scripts/form-test.mjs` checks all of this, and `ENGINE=webkit` runs it in Safari's engine inside the Playwright container.
- Because the bar is always there, Call and Text pills inside a page only show on a computer (`.no-bar-only`, which hides anything under 900px). Never put a second pair right above the bar. They are one component, `src/components/Reach.astro`, and sit under the first headline on Home, Websites and Computer help, and under the lead of the form part on Websites.
- A page that would end on reviews or on his photo ends with `src/components/Ending.astro`: "Text or call 843-901-4691." as the headline with the number in orange, and a link to the note form under it. It is on Home and Computer help, on every size (Will wanted it on phones too, 2026-12-18). Websites and Contact end on the form, About ends on "Where to find me", so they don't get one.
- The text message starts with `hello` from `src/data/site.js` ("Hi Will, I found your website.") unless the page passes its own.
- Home’s first screen is the headline, two tiles (Websites from $299 in orange, Computer help $40 to $120) and a line of stars that leads to the reviews ("6 reviews on Google, all 5 stars"). They have to fit above the bar on every iPhone size.
- Footer: one sentence, the pages, phone and email, his links. On a computer the three lists sit on the same three columns as a row (4 + 6 + 2), the last one lined up with the right edge like the arrows above it.

## Motion

Almost none, on purpose. Arrows slide 4px on hover, buttons press in 2%, pages cross-fade (view transitions). Nothing in the first screen moves or fades in. All of it is off when the phone asks for reduced motion.

Every `:hover` rule lives in one `@media (hover: hover)` block near the end of `site.css`. A thumb has no hover, and on an iPhone a hover colour stays on after a tap (the orange Text button would stay cream). New hover styles go in that block.

## Pages built so far

| Page | Address | Its one job |
|---|---|---|
| Home | `/` | say who, what, where and send people to the right page |
| Websites | `/websites/` | prices, how it works, then text or write |
| Computer help | `/computer-help/` | call or text about a computer |
| About | `/about/` | the link for college applications |
| Contact | `/contact/` | every way to reach him plus the form |
| Marketing | `/marketing/` | show what he does (film the job, post it), then text him. Four big sections, each built on a picture. No price. |
| Lost page | `/404.html` | a way back and the call bar |

## Notes and decisions

- 2026-12-18: direction picked from Will's answers on the planning page (he liked Ido, Jason Cameron, Treasure and Rafael; websites first; About on its own page; Text bigger than Call; Tidewater and the practice sites out; age only on About). Will has not signed it off yet.
- Copy is Will's own sentences from the old site wherever they existed. New sentences are plain first person. No long dashes.
- A list of three or more gets a comma before the last "and" or "or" ("the domain, the files, and the login"). His old sentences do it, so the new ones follow.
- Place names in running text are tied with a no-break space, written `Mount&nbsp;Pleasant` (also Dunes West, Park West, South Carolina and Raspberry Pi), so a name never splits across two lines. Words the site never uses are listed in the site check's `facts.json` under `never` (Will, 2026-12-22). Headlines, reviews and the page summaries for Google are left as they are.
- Reviews are the six from the old site, text unchanged, never sliding. Each has five orange stars next to the name (one drawn shape in `Reviews.astro`, read out as "5 stars"). Home shows three, Computer help all six, About two (`<Reviews names={[...]} />`).
- Times are the old site's: Starter "about 1 week", Standard "1 to 2 weeks", "Most projects are done within a week", "3 to 7 days" typical turnaround, replies "within a day".
- No samples of client work: Will took every one off the list. The Websites page says this site is the sample.
- The photos are his real ones (Will picked them, 2026-12-18), made by `scripts/make-photos.sh` from his iPhone originals, with all photo data (location included) dropped. Never redraw them. His photo, shirt and tie with two thumbs up, cropped so nobody else in the restaurant shows: `public/img/will-portrait-560.webp` / `-960.webp`, whole on About (`.photo`) and square from the hair to the thumbs on Home's last part (`.photo.head`); `will-face.webp` is the header circle and the share picture. Working on a laptop, cropped so the street sign on the wall is out of frame: `will-repair-560.webp` / `-960.webp`, square on Computer help (`.photo.square`). A new cut is a new class, not a new file. A new photo means choosing every cut again for that photo and looking at each on a phone and a computer: the old desk photo's 3:2 cut showed half of the new portrait (Will: "you cropped and sized it wierd", 2026-12-18). No cut hides more than 30% of a photo (check `photo-fit`). On a computer the photo fills the right 5 columns (no width cap there), so both of its edges sit on the grid.
- The Contact pill and bar are the only filled or outlined pills. Don't add more button styles.
- Facts live in `src/data/site.js` (phone, email, links, prices, reviews) so they can't disagree between pages.
- `/index.md` and `/llms.txt` are made from `src/data/site.js` at build time (`src/pages/index.md.js`, `src/pages/llms.txt.js`), so they can’t fall behind the pages.
- Tools in `scripts/`: `mockup-build.sh` (rebuild while the preview server runs, never plain `astro build`), `form-test.mjs` (the note form, nothing is really sent), `make-pictures.mjs` (share picture and icons from `share-picture.html` and `public/favicon.svg`). The uncropped photo is in `scripts/photos/` and is not published.
- A fact on the right of a row (`.row-fact`) may break anywhere, so a long email or handle never pushes a small phone sideways. The email on Contact has a `<wbr>` before the @ so it breaks there first.
- No `style=""` on tags. Spacing between two kinds of block is one rule in `site.css` (`.part > .rows + .say`).
- 2026-12-18 audit (handbuilt-audit): fixed the late-font jump, focus hidden under the bar, the email row on 320px phones, sticky hover on touch, "StandardMost popular" read as one word, and the bar outside any region. The one thing left then (the bottom of the message box under the bar) went away later the same day, when the bar started stepping aside while someone types.
- The note form (`ContactForm.astro`) asks for name, email, an optional phone ("if you'd rather get a call or text") and the message. `<ContactForm business />` adds the optional business box, on Websites only.
- 2026-12-18 blind review: four readers who knew nothing about the site (a college reader, a neighbour with a broken laptop, a business owner, a design critic) went through it. Fixed from their notes: Call and Text under the headline on a computer, the price in the first sentence of Computer help, his photo on Computer help and Home, a heading in the customer's words ("Slow computer, a virus, Wi-Fi or printer trouble."), "What it costs." in place of a slogan, stars on reviews, reviews on About, a plain sentence about what Claude wrote, a phone box in the form, and the 7 + 5 computer layout. Left for Will: there is no built website to show, and the other items on the planning page under "Only you can do".
- 2026-12-18 second blind review: a fresh reviewer who saw only pictures gave the phone 7.5 of 10 and the computer 6.5. Fixed from it: the empty half beside the form on Contact and Websites (the form now runs the full width), pages that just stopped on a computer (`Ending.astro`), footer lists that stopped at half width, lost-page arrows 16px in from the edge, a last word alone on a line in rows without a fact, the price being the smallest thing in Home's price rows (now `.price`, the same size as on Websites), "December 17, 2026" breaking in two, and the bar sitting on the form while typing. On a phone Home's last part now shows his face before the words about him: the picture comes first in the page and CSS puts it back on the right on a computer. Left for Will, on the planning page under "Only you can do": the main button on a computer is "Text me", which only does something on a Mac; a house-call row and a usual price per kind of repair; the one photo being the only picture on the site. Left alone on purpose: the bar on About and Contact, the dashed link underlines, a forced line break in Home's headline.
- Before a change goes live: `~/Desktop/Will's Portfolio/checks/run.sh <address> <folder>` has to say 34 of 34.
