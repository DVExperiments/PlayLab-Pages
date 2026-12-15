# Updating the Academic literacy page

The Academic literacy page is the interactive version of the academyEX Academic literacy series. It's one file, `academic-literacy/index.html`, and the original handouts and slides are in `academic-literacy/files/`.

Live link: `https://YOUR-USERNAME.github.io/playlab-pages/academic-literacy/`

## What's on the page

| Section | What students do |
|---|---|
| Start here | See the five steps and their progress, and download the handouts and slides |
| Back to study | Sort workplace and academic writing, place sentences on the thinking ladder, rank sources, decide whether GenAI uses are OK, order the writing process |
| Decode a task | Highlight the practice task in three colours and check it, quiz the instruction words, sum the task up in their own words, highlight their own task |
| Research questions | Sort area, topic and question, pick the stronger question, choose PICO or SPIDER, match questions to study designs, spot pitfalls, and build their own question step by step (the worksheet), then send its parts to Search smarter |
| Search smarter | Build a Google Scholar or CORE search from keywords and related terms, keep a search log, practise judging sources, check and save their own sources |
| Finding sources | Order the five-step search plan, browse and search the directory of tools, try Google search tricks, practise citation chaining, judge AI research tools, order the ways to get full text free, spot red flags, tick off Zotero set-up |
| Literature reviews | Sort summary from synthesis, rewrite a summary as synthesis, order the funnel, read down an example synthesis matrix, build their own matrix (saved, downloads as CSV), sort analysis from opinion, label four example paragraphs |
| Anatomy of writing | Plan word counts, turn an ideas map into topic sentences, label an introduction, body paragraph and conclusion, rebuild a paragraph, practise the critical move, label an APA reference and quiz in-text citations |
| Sentence starters | Search and add starters to a scratchpad, practise hedging and linking words |
| Practice task | Read the task and plan, run the Draft X-ray on a draft, tick off the draft checklist |
| Glossary | Search the terms, then test themselves |

Students' ticks, notes, searches and sources are saved in their own browser only. Nothing is sent anywhere, and nothing is stored in this repository. The Draft X-ray isn't saved at all.

## Changing the words

All the words students read are in the **CONTENT** section near the bottom of `index.html`. Each list has a comment explaining it.

1. Open `academic-literacy/index.html` on GitHub and click the pencil icon (Edit this file).
2. Press Ctrl+F (Cmd+F on a Mac) and search for the list you want, for example `const GLOSSARY`.
3. Edit the words between the quote marks, then click **Commit changes**.

Keep the quote marks, commas and brackets. If a word needs a double quote mark inside it, type `\"`. If the page goes blank after an edit, a missing comma or quote mark is the usual cause: open the file's **History** to undo the last change.

Some lists you might change:

| To change | Search for |
|---|---|
| Glossary terms | `const GLOSSARY` |
| Sentence starters | `const STARTERS` |
| The practice task | `const PRACTICE_TASK` |
| The highlighted version of the task in Decode a task | `const TASK_SEGS` |
| The example paragraphs to label | `const PARAS` |
| The draft checklist | `const DRAFT_CHECKS` |
| Research questions | `const RQ_LEVEL_Q`, `const RQ_FOCUS`, `const PICO`, `const SPIDER`, `const FRAMEWORK_Q`, `const DESIGN_Q`, `const RQ_PITFALL_Q`, `const RQ_CHECKS` |
| Finding sources | `const SEARCH_PLAN`, `const WHERE` (the directory, with links), `const WHICH_TOOL_Q`, `const TRICKS_Q`, `const CHAIN_Q`, `const WORKED`, `const RED_FLAG_Q`, `const AI_TOOLS_Q`, `const ZOTERO` |
| Literature reviews | `const SYNTH_Q`, `const LR_FUNNEL`, `const MATRIX_EXAMPLE`, `const MATRIX_Q`, `const OPINION_Q`, `const LR_PARAS`, `const LR_CHECKS`, `const LR_REFERENCES` |
| Quiz questions | `const LADDER_Q`, `const GENAI_Q`, `const OPERATORS_Q`, `const CITE_Q`, `const HEDGE_Q`, `const LINK_Q` |

In quiz lists, the number after the options is the position of the right answer, counting from 0. For example, in `["Question", ["A", "B", "C"], 1, "Why"]` the right answer is B.

If you change the practice task, update `TASK_SEGS` too. It's the same task split into pieces, each marked `"topic"` (pink), `"instr"` (lime), `"src"` (blue) or `""` (no highlight needed). Joined together, the pieces must read as the whole task.

## Updating the handouts and slides

1. Open the `academic-literacy/files` folder on GitHub, then **Add file → Upload files**.
2. Upload the new file with exactly the same name to replace the old one, then commit.

To add a new file, upload it, then add a line to `const FILES` in `index.html` with its title, type (`"PDF"` or `"PPTX"`), file name and the section it belongs to.

## Pictures

- **Slides:** each section shows its slides in a slide viewer, with the presenter's notes. The pictures are in `academic-literacy/images/slides/`, one folder per deck, named `s-01.jpg`, `s-02.jpg` and so on. The notes are in `const DECKS`, one per slide, in order. If you change a deck, export its slides as pictures (in PowerPoint: **File → Export → JPEG**), rename them to match, upload them over the old ones and update the notes. `const SLIDES_IN` says which slides each section shows.
- **Handout previews:** the first page of each PDF, in `academic-literacy/images/handouts/`.
- **Card pictures on the Resources page:** screenshots of each section, in `academic-literacy/images/covers/`. Replace one by uploading a new picture with the same name (16:9, about 800 × 450 pixels).

## Back to Resources

The **Back to Resources** button and the link at the top of Start here go to the address in `resourcesPage` in `SETTINGS`, near the top of the CONTENT section. Inside the Google Site they open in a new tab, because an embedded page can't change the page around it.

## Where it's linked from

The Resources page lists each section under **Guides and tutorials → Academic skills**, topic *Academic literacy*. The links are in `resources/index.html`: search for `ACADEMIC_LITERACY`. If you give the page its own Google Sites page, paste that page's address into `ACADEMIC_LITERACY` so the links open inside the site.

You can link straight to any section by adding its name after `#`: `#back`, `#decode`, `#questions`, `#search`, `#sources`, `#litreview`, `#anatomy`, `#starters`, `#task` or `#glossary`.

## Adding it to the Google Site

1. In Google Sites, add a page (for example, **Academic literacy** under Resources).
2. **Insert → Embed → By URL**, paste the live link, and choose **Whole page**.
3. Drag the embed to full width and make it tall (about 2,000 pixels), then publish.

Some browsers don't keep saved work inside an embedded page. That's why the Start here page tells students to open the full page for longer sessions.
