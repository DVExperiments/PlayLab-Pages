# Portfolios and presenting: how to update

`portfolios-presenting/index.html` is one self-contained page. All the words are in the
**CONTENT** section of the first `<script>`. Edit the text between the quote marks
and keep the commas and brackets. It shares its layout and building blocks
(quizzes, ordering activities, checklists, slide viewer) with `futures-methods/` and
`academic-literacy/`.

## Sections

| Section (link) | What students do | Edit |
|---|---|---|
| Start here (`#start`) | "What do you need?" picker, overview, all downloads | `PICKER` |
| Pitching your project idea (`#pitching`) | Order the pitch structure, sort Make it stick lines, match slide fixes to Mayer's rules, plan a pitch with timing, rehearsal checklist | `PITCH_PARTS`, `SUCCESS_Q`, `MAYER_Q`, `PLAN_PARTS`, `PLAN_EXAMPLE`, `REHEARSE_CHECKS` |
| Reflective practice (`#reflection`) | Sort What? / So what? / Now what?, order Gibbs' cycle, identify levels of reflection, write a reflection with sentence starters | `WSN_Q`, `GIBBS`, `LEVELS`, `LEVEL_Q`, `STARTERS` |
| Curating your portfolio (`#portfolio`) | Keep or leave out, caption builder, accessibility check, permission and credit checklist | `SELECT_Q`, `CAPTION_PARTS`, `ACCESS_Q`, `PERMISSION_CHECKS` |
| Glossary (`#glossary`) | Search terms, test-yourself quiz | `GLOSSARY` |
| References (`#references`) | Full APA 7 reference list | `REFS` |

"Where this fits in the MTF" text for each topic is in `MTF_FIT`. Check it against
the current weeks in My Journey when the programme changes.

## Slides, guides and worksheets

Each topic has three files in `portfolios-presenting/files/`: a slide deck with
presenter's notes (`.pptx`, on the academyEX template), a guide (`_guide.pdf`) and a
worksheet (`_worksheet.pdf`). They are listed in `FILES`.

The slide viewer uses pictures of each slide in `images/slides/<deck name>/s-01.jpg` …,
and the notes in `DECKS`. If you change a deck, export the slides as pictures again
(1120 × 630 pixels) and update its notes in `DECKS`. `images/handouts/` holds a preview
of the first page of each PDF.

## References

Every source is in `REFS` (APA 7, with `<i>…</i>` for italics). Each section's
"Sources for this section" card lists the ids it uses: search for `refsCard([` to
change them.

## Students' work

Tools save in the browser only (key `playlab-portfolios-presenting-v1`). Nothing is
sent anywhere. Students can copy what they make.

## Links

- `SETTINGS.resourcesPage`: where "Back to Resources" goes.
- `SETTINGS.journeyPage`: where "See the weeks in My Journey" goes.
- `SETTINGS.playPage`: where "Make a Studio Card" goes. Paste the Google Sites Play
  page address here if you'd rather it opened the site page.

## Resources page and Patch

The Resources page lists each topic as a guide card under **Portfolios and presenting**
(`GUIDES` in `resources/index.html`, using `PORTFOLIOS_PRESENTING`). Cover images are
in `portfolios-presenting/images/covers/`. Patch reads this page's `VIEWS`, `PICKER`
and `GLOSSARY` (see `patch/patch.js`).
