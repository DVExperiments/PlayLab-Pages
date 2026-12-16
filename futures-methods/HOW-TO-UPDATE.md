# Futures and design methods: how to update

`futures-methods/index.html` is one self-contained page. All the words are in the
**CONTENT** section of the first `<script>`. Edit the text between the quote marks
and keep the commas and brackets. It shares its layout and building blocks
(quizzes, ordering activities, checklists) with `academic-literacy/`.

## Sections

| Section (link) | What students do | Edit |
|---|---|---|
| Start here (`#start`) | "Which method do I need?" picker, overview | `PICKER` |
| Futures thinking (`#futures`) | Explore the futures cone, quiz on the cone's questions, sort signals/trends/drivers, build a futures wheel | `CONE`, `SDT_Q`, `SDT_DEFS`, `WHEEL_EXAMPLE` |
| Horizon scanning (`#scanning`) | Sort changes into STEEP, keep a scanning log (downloads as CSV) | `STEEP`, `STEEP_Q`, `SCAN_WHERE`, `SCAN_EXAMPLE` |
| Systems thinking (`#systems`) | Sort the iceberg levels, reinforcing vs balancing loops, build a loop, order leverage points | `ICEBERG`, `ICEBERG_Q`, `LOOPS_Q`, `LOOP_EXAMPLE`, `LEVERAGE` |
| Scenarios (`#scenarios`) | Order the scenario process, choose axes, build a 2×2 scenario matrix | `SCEN_STEPS`, `AXES_Q`, `SCEN_EXAMPLE` |
| Three Horizons and backcasting (`#horizons`) | Sort examples into horizons, forecasting vs backcasting, backcasting planner | `HORIZONS`, `H_Q`, `BACK_Q`, `BACKPLAN_EXAMPLE` |
| Co-design and stakeholders (`#codesign`) | Order Arnstein's ladder, user-centred vs co-design, stakeholder power–interest map, engagement checklist | `LADDER`, `UCD_Q`, `GRID`, `STAKE_EXAMPLE`, `ENGAGE_CHECKS` |
| Glossary (`#glossary`) | Search terms, test-yourself quiz | `GLOSSARY` |
| References (`#references`) | Full APA 7 reference list | `REFS` |

"Where this fits in the MTF" text for each method is in `MTF_FIT`. Check it against
the current weeks in My Journey when the programme changes.

## Slides, guides and worksheets

Each method has three files in `futures-methods/files/`: a slide deck with presenter's
notes (`.pptx`, on the academyEX template), a guide (`_guide.pdf`) and a worksheet
(`_worksheet.pdf`). They are listed in `FILES` and shown on each method's page and on
Start here.

The slide viewer uses pictures of each slide in `images/slides/<deck name>/s-01.jpg` …,
and the notes in `DECKS`. If you change a deck, export the slides as pictures again
(1120 × 630 pixels) and update its notes in `DECKS`. `images/handouts/` holds a preview
of the first page of each PDF.

## References

Every source is in `REFS` (APA 7, with `<i>…</i>` for italics). Each section's
"Sources for this section" card lists the ids it uses: search for `refsCard([` to
change them. If you add a claim from a new source, add the source to `REFS` and its
id to that section's list, and cite it in the text as (Author, Year).

## Students' work

Tools save in the browser only (key `playlab-futures-methods-v1`). Nothing is sent
anywhere. Students can copy or download what they make.

## Links

- `SETTINGS.resourcesPage`: where "Back to Resources" goes.
- `SETTINGS.journeyPage`: where "See the weeks in My Journey" goes.

Inside the Google Site these open in a new tab.

## Resources page and Patch

The Resources page lists each method as a guide card under **Futures and design
methods** (`GUIDES` in `resources/index.html`, using `FUTURES_METHODS`). Cover
images are in `futures-methods/images/covers/`.

Patch reads this page's `VIEWS`, `GLOSSARY` and `PICKER`, so new sections and
glossary terms become answerable automatically. Patch's own definitions of these
methods (in `patch/patch-concepts.js`) link here too.
