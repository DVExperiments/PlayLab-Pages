# How to update the Resources page

A plain-language guide for the Futures PlayLab team. Everything is done in the browser on GitHub.

Changes go live within about two minutes. If you don't see a change, refresh with **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac).

**Contents**
- [Where everything lives](#where-everything-lives)
- [One layout for every list](#one-layout-for-every-list)
- [Editing the page safely](#editing-the-page-safely)
- [Add a guide or tutorial video](#add-a-guide-or-tutorial-video)
- [Add an external resource](#add-an-external-resource)
- [Update tools and software](#update-tools-and-software)
- [Learning videos in the LMS](#learning-videos-in-the-lms)
- [Change a good practice guideline](#change-a-good-practice-guideline)
- [Add a law or regulation link](#add-a-law-or-regulation-link)
- [Add or change an FAQ](#add-or-change-an-faq)
- [Connect the "Ask the Futures PlayLab" form](#connect-the-ask-the-playlab-form)
- [If something goes wrong](#if-something-goes-wrong)

---

## Where everything lives

| Section | Where you change it |
|---|---|
| Guides and tutorials | `resources/index.html`, the `GUIDES` list |
| Tools and software | The **Futures PlayLab Tool Finder** repo (`dvexperiments/PlayLab-Tool-Finder`), using its Excel workbook. Nothing to change here |
| External resources | `resources/index.html`, the `EXTERNAL` list |
| Made by students | `resources/index.html`, the `STUDENT` list |
| "Share something you made" buttons | `resources/index.html`, `shareForm` in `SETTINGS` (empty means it uses the request form) |
| Good practice guidelines | `resources/index.html`, the `POLICIES` list |
| academyEX's official policies | the footer of every page: `SITE.policies` in `site/site.js` |
| Tool topic categories | `resources/index.html`, `TOOL_AREAS` |
| LMS addresses of the learning videos | `resources/index.html`, `LMS_VIDEOS` |
| Laws and regulations | `resources/index.html`, the `LAWS` list |
| FAQs | `resources/index.html`, the `FAQS` list |
| "Ask the Futures PlayLab" buttons | `resources/index.html`, `requestForm` in `SETTINGS` |

The "What do you want to do?" search on the Resources home page searches all of these automatically.

---

## One layout for every list

**Guides and tutorials is the template for the other lists.** Guides and tutorials, Tools and software, External resources and Made by students all work the same way:

- a search box across the top
- a **category menu** on the left (All categories, then each category with its colour dot and count)
- under **All categories**, a section for each category: its name, a one-line description and a **View category** button
- inside a category: a header with its icon, name and description, **topic** chips (plus **Cultural focus** where it applies), then the cards

Guides, external resources and Made by students share the same categories and topics (`GUIDE_AREAS`). Tools use their own topic categories (`TOOL_AREAS`, see [Update tools and software](#update-tools-and-software)) in the same layout. Every section's heading follows the same pattern: what's in it, then "Choose a category, then a topic, or search". Keep that pattern when you edit a heading or add a section.

---

## Editing the page safely

1. On GitHub, open the `resources` folder, then `index.html`.
2. Click the **pencil icon** to edit.
3. Press **Ctrl+F** (Cmd+F on a Mac) and search for the list name, for example `const GUIDES`.
4. Make your change, then click **Commit changes** twice.

Keep the punctuation as it is: text inside straight double quotes `"like this"`, each entry ending with `},`, and the square and curly brackets left in place. Apostrophes inside text are fine (`"Dylan's guide"`).

---

## Add a guide or tutorial video

Guides are interactive pages, documents or videos made by the Futures PlayLab team. **Learning videos now live in the LMS**: see [Learning videos in the LMS](#learning-videos-in-the-lms). The steps below still work for a document, a slide deck or a web page.

### How guides are organised

Guides are grouped into six **categories** (`area:` in the code), shown down the left of the Guides page in this order. The hands-on Futures PlayLab categories come first, then the academic ones:

| Category (`area:`) | For guides on… | Topics |
|---|---|---|
| Getting started (`"start"`) | Finding your feet in the MTF | Getting started (the LMS, Slack) |
| Futures and design methods (`"methods"`) | Ways of thinking used across the programme | Futures thinking, Systems thinking, Design thinking, Prototyping, Co-design |
| Making with technology (`"making"`) | Creating with AI, video, 3D, code | AI, Video, 3D and XR, Coding |
| Portfolios and presenting (`"portfolio"`) | Showing your work and thinking | Portfolios, Pitching and presenting, Reflective practice |
| Academic skills (`"academic"`) | Postgraduate reading, writing and thinking | Academic literacy, Referencing |
| Research and inquiry (`"research"`) | Planning and doing research | Research questions, Finding sources, Literature reviews, Research methods, Research ethics |

To change the order, move the lines in `GUIDE_AREAS`. Te Ara Kōtihi isn't in Resources: it's on the About page.

- An area with no guides doesn't show. Nothing is shown to students as "coming soon".
- Inside an area, guides can be filtered by **topic**, and by **Cultural focus** if any guide there has one.
- The areas are the categories for the whole page, and each has a fixed list of `topics`. Guides, external resources and Made by students all use these topics, so the filters match. To rename an area, change its description or add a topic, search for `const GUIDE_AREAS = [` in `resources/index.html`. To add a whole new area, copy one of the lines in that list and give it a new `id`. Keep each area's `id` the same once guides use it.
- If a guide has no `area`, the page puts it in the area whose topics include its topic, or in a **More guides** area.
- A guide with no link (`url:""`) is hidden until you add one, except a learning video series (`lms:true`), which always shows.

### 1. Share the file so students can see it

1. In Google Drive, right-click the video, doc or folder and choose **Share → Share**.
2. Under **General access**, choose **Anyone with the link**. Students use their own email addresses, not academyEX accounts, so files shared only with academyEX won't open for them.
3. Click **Copy link**, then **Done**.

Sharing with **Anyone with the link** also makes the preview picture show on the card.

### 2. Add it to the page

In `resources/index.html`, search for `const GUIDES = [` and add a line at the top of the list (newest first):

```js
  {title:"Writing a good research question", summary:"Turn a broad interest into a focused, answerable question.", area:"research", topic:"Research questions", type:"video", url:"PASTE THE DRIVE LINK HERE", length:"6 min", added:"2026-11-25", featured:false},
```

| Part | What to put |
|---|---|
| `title` | The guide's name |
| `summary` | One or two sentences about what it covers |
| `area` | Which area it belongs to: `"start"`, `"academic"`, `"research"`, `"methods"`, `"making"` or `"portfolio"` (see the table above) |
| `topic` | One of the area's `topics` in `GUIDE_AREAS`, exactly as written there, e.g. `"Research questions"`. If none fits, add the topic to the area first |
| `culture` | Optional. `culture:true` if the resource has a cultural focus (te ao Māori, Te Tiriti, Indigenous and Pacific perspectives, diversity). It gets a Cultural focus label and appears under Cultural focus on the Resources home page |
| `type` | `"guide"` (a document, slides or web page), `"lms"` (a video series in the LMS, with `lms:true`), or `"video"` / `"collection"` (a single Drive video or folder, if you ever need one outside the LMS) |
| `url` | The Drive file or folder link. YouTube links and other web links work too |
| `length` | Optional, e.g. `"6 min"`. Use `""` to leave it out |
| `added` | Today's date as year-month-day. The guide shows **New** for 30 days |
| `featured` | `true` to show it in "Featured and new" on the Resources home page |

Drive videos, Drive folders, Google Docs, Slides and YouTube links open inside the page. For a folder, students see its videos as a grid and each video opens in a new tab. Other links open in a new tab.

The **Using the LMS** guide stays hidden until you add the LMS's own help page to `LMS_LINKS` (see **LMS links** below).

---

## LMS links

Your course materials live in the LMS, so the page points students there. Find `const LMS_LINKS` in `resources/index.html` and paste:

- `home`: the LMS home page. An **Open the LMS** button appears on the Resources home page.
- `orientation`: the LMS's own getting-started or help page. The **Using the LMS** guide appears under Getting started.
- `library`: the academyEX library or databases page, if there is one.

Leave any you don't have as `""`: nothing broken shows.

Course pages for My Journey are set separately, in `LMS_COURSES` in `student-journey/index.html`.

## Checking links

Check every link once a term, and after adding one:

- Open it in a private (incognito) window, signed out of every Google account. That's how students see it: they use their own email addresses, not academyEX accounts. Google Drive files, folders and Docs need **Share → General access → Anyone with the link**.
- Prefer the original source (the publisher, the government site, the journal) over copies on other sites, and check the page still says what the description says.
- Remove a resource if its page has gone, moved behind a paywall or login, or is no longer the best source.

## Add an external resource

External resources are talks, videos, articles and courses from other websites.

In `resources/index.html`, search for `const EXTERNAL = [` and add a line:

```js
  {title:"Designers: think big!", source:"TED", summary:"Tim Brown on design thinking.", area:"methods", topic:"Design thinking", url:"https://www.ted.com/talks/tim_brown_designers_think_big", length:"16 min", added:"2026-11-25"},
```

- `source` is who made it, e.g. `"TED"`, `"YouTube"`, `"IDEO"`, `"Harvard Business Review"`.
- **YouTube, TED and Vimeo** links play inside the page. YouTube videos get their thumbnail automatically.
- Any other link (articles, courses, websites) opens in a new tab.
- Add `featured:true` to show it on the Resources home page.

TED-Ed lessons, NASA videos and articles open in a new tab. The "Latest journal articles" entry links to a Taylor & Francis journal's latest articles: change its `title` to the journal's name so students know what it is.

---

## Add a resource made by a student

Students share their guides, templates, tools and examples through the **Share something you made** button, which opens the same form as resource requests for now. When a submission comes in:

1. Open the link and check it's useful and appropriate to share.
2. Make sure the student is happy for it to appear on the page, and how they'd like to be credited.
3. If it's a Google Drive file, check its sharing is set to academyEX (or anyone with the link) so other students can open it.
4. In `resources/index.html`, search for `const STUDENT = [` and add a line at the top of the list:

```js
  {title:"Stakeholder map template", by:"Aroha Smith", gen:"Gen30", summary:"A Miro template for mapping who is affected by a technology, who decides and who is missing.", topic:"Systems thinking", url:"https://miro.com/...", added:"2026-11-25"},
```

- `by` is the name the student wants shown. `gen` is optional.
- Links work the same as guides and external resources: Drive files, Drive folders and YouTube play inside the page, other links open in a new tab.
- Add `featured:true` to show it on the Resources home page.

**Before launch:** the list starts with three sample resources marked "Sample" so you can see how the section looks. Delete those three lines once you've added real ones, or set `showSamples: false` in `SETTINGS` to hide them. Samples never appear in search results or on the Resources home page.

**The submission form:** "Share something you made" opens the student submission form in `shareForm` in `SETTINGS`. If you ever leave it empty, the buttons use `requestForm` instead. Student resources use the same categories and topics as guides, so give each one a `topic` from `GUIDE_AREAS`.

---

## Update tools and software

The Tools section reads its tools straight from the **Futures PlayLab Tool Finder**, so you keep updating tools exactly as before:

1. Edit your `tools.xlsx` workbook.
2. Upload it to the `data` folder of the `PlayLab-Tool-Finder` repo.
3. Wait for its build to finish (Actions tab).

The Resources page picks up the changes automatically, including cover images. The Tool Finder's own README explains the workbook columns and cover images.

### Getting started: "Find the right tool for your idea"

The top of Tools and software pairs a commonly used paid tool with a free alternative for 12 things students might want to make (video editing, image editing, 3D modelling and so on). Each card leads with the task in large type on a coloured band (the colour matches the tool's category), so students can start from what they want to make. Below it is the suggested free tool with a small cover picture from the Tool Finder, a link to the paid tool's website and how much learning it takes. Selecting anywhere on the card opens the free tool's details (what's free, what it's best for, a tutorial link).

- **To change or add a pair**, search for `const TOOL_SWAPS = [` in `resources/index.html`. Each line has a `task`, an `ico` (the small picture next to the task: video, image, camera, pen, wave, cube, globe, layout, nodes, chart, stats or screen), a `paid` tool (`name` and `url`) and a `free` tool (`name`, Tool Finder `id` and `url`).
- **The free tool needs to be in the Tool Finder** for its cover, learning level and details to show. If it isn't, the card still works, but it opens the tool's website instead.
- **Check the links now and then**, as product pages move. A free tool might not do everything the paid one does, which is why the page calls them alternatives.

### AI prompting drop-down

AI prompting has its own drop-down in the sidebar (and a hover panel), listing the parts of the page: Why the right words matter, Find the right words, Prompt builder, Practice quiz, The slides, Use AI responsibly and Downloads. Choosing one jumps to that part, and the highlight follows you as you scroll. To rename an item or change its description, search for `const PROMPT_SECTIONS = [` in `resources/index.html`. If you add a new part to the page, give its `<section>` an `id` and add a matching line to the list.

### Getting started in the sidebar menu

The Tools and software drop-down (and its hover panel) starts with **Getting started**, which jumps to the "Find the right tool for your idea" cards. **All tools** and each category skip past those cards, straight to the search bar at the top of the tool list. "View category" and "See all" do the same. The menu item is set in `extras:` on the `toolsMenu` line in `resources/index.html`.

### "All categories" shows 6 tools per category

To keep the page short, "All categories" shows the first 6 tools in each category (in the chosen order), followed by a "See all" button. Searching still shows every match. To change the number, search for `preview:6` in `resources/index.html`.

### Topic categories

The Tool Finder sorts tools by task ("Make and edit video"). This page groups them by **topic**, in six categories, in `TOOL_AREAS` in `resources/index.html`:

| Category | Tool Finder categories it holds (and the topic name shown) |
|---|---|
| AI | AI and machine learning (AI tools) |
| Research, ideas and planning | Research and referencing · Data and systems thinking (Data and systems) · Explore ideas together (Brainstorming and mapping) · Plan and organise (Planning) |
| Design and images | Design graphics and edit images (Graphics and images) · Find assets for your projects (Free images, sound and fonts) · Quick fixes and accessibility |
| Video, sound and 3D | Make and edit video (Video editing) · Record screens and work with sound (Screen recording and sound) · Animate in 2D and 3D (Animation and 3D) |
| Prototypes, code and games | Prototype an app or website (App and web prototypes) · Coding and web development (Coding) · Make games and interactive stories |
| Presenting and publishing | Present your work (Presentations) · Publish a website or portfolio (Websites and portfolios) · Work with PDFs (PDFs) |

**If you add a new category in the Tool Finder**, add it to one of these lines as `["Tool Finder category", "Topic name"]`, using the Tool Finder name exactly. Until you do, its tools show under **More tools**.

If the Tool Finder ever moves to a new address, change `toolFinder` in `SETTINGS`.

---

## Learning videos in the LMS

The Futures PlayLab's learning videos are uploaded to the LMS, not embedded on this page. Each video series keeps a card in Guides and tutorials:

- **Making with AI** (Making with technology)
- **Design thinking** (Futures and design methods)
- **Building a portfolio in Google Sites** (Portfolios and presenting)

**When a series is in the LMS**, copy its LMS address and paste it into `LMS_VIDEOS` near the top of the `<script>`, for example `makingWithAI: "https://…",`. Its card then opens the LMS in a new tab. Until then, selecting the card explains that the series is moving to the LMS. The card shows **Open the LMS** if `LMS_LINKS.home` is filled in.

The Portfolios and presenting page also has a "Build your portfolio in Google Sites" button. Paste the same LMS address into `sitesVideos` in that page's `SETTINGS`. Until then, the button goes to Guides and tutorials.

**To add another series:** add a line to `LMS_VIDEOS`, then add a guide with `type:"lms", lms:true, url:LMS_VIDEOS.yourName`.

---

## Change a good practice guideline

**Good practice guidelines** (the section students see as "Good practice guidelines", address `#policies`) is practical guidance on using AI, giving credit, copyright and privacy, and accessibility, followed by the New Zealand laws behind it.

**academyEX's official policies aren't here.** The code of conduct (Tikanga), the AI Guidelines, the privacy policy, and the terms and conditions are linked in the footer of every page (`SITE.policies` in `site/site.js`). A guideline card can link to the official document it summarises.

In `resources/index.html`, search for `const POLICIES = [`.

- Change the `summary` or the `points` (each point is in quotes, separated by commas).
- `link` is the official document the card summarises, and `linkLabel` is its button text. Leave `link:""` if there isn't one.
- To make the button jump to a group of laws instead, leave `link:""` and add `more:"copyright"` (or `"other"`) and `moreLabel:"Button text"`.
- Copy a whole entry (from `{title:` to `},`) to add another guideline. `ico` can be `spark`, `people`, `copy`, `access` or `shield`. `tone` can be `lilac`, `peach`, `mint`, `sky` or `butter`.

These are summaries: ask the policy owner to check the wording before launch.

---

## Add a law or regulation link

Under the policy cards is a "Laws and regulations in Aotearoa" section with two groups: **Copyright** and **Other relevant laws and regulations**.

In `resources/index.html`, search for `const LAWS = [`. Each link is one line inside its group's `links:[ ... ]`:

```js
    ["Privacy Act 2020", "NZ Legislation", "How personal information must be collected, used, stored and shared in New Zealand.", "https://www.legislation.govt.nz/act/public/2020/0031/latest/LMS23223.html"],
```

The four parts are: title, who publishes it, a one-line description, and the link. To start a new group, copy a whole group (from `{id:` to `]},`) and give it a new `id`, `group` name and `intro`.

These links are included in the "What do you want to do?" search.

---

## Add or change an FAQ

In `resources/index.html`, search for `const FAQS = [`. Questions are grouped (About the Futures PlayLab, Choosing tools, Cost and access). Each question is one line:

```js
    ["Can I borrow equipment?","Yes. Ask the Futures PlayLab team in Slack to book it."],
```

To link to another section in an answer, write the link text in square brackets followed by the section in round brackets: `[Tools and software](#tools)`. Sections are `#overview`, `#guides`, `#tools`, `#external`, `#policies` and `#faqs`.

To add a group, copy a whole group (from `{group:` to `]},`) and change its name and questions.

---

## Connect the "Ask the Futures PlayLab" form

The "Ask the Futures PlayLab" buttons are greyed out until a form is connected. In `SETTINGS`, paste your request form's link between the quotes after `requestForm:` (Google Form → **Send** → link icon).

---

## If something goes wrong

- **The page is blank or a section disappeared after an edit:** usually a missing comma or quote mark. Open `resources/index.html` on GitHub, click **History**, compare with the last version, fix the line and commit again.
- **A Drive video won't play:** check its sharing (step 1 of adding a guide). Students can always use "Open in a new tab".
- **Tools say "The tool list didn't load":** check the Tool Finder site still opens on its own. If it does, check `toolFinder` in `SETTINGS` matches its address exactly.
- **A thumbnail shows a coloured placeholder:** that's expected for Drive files that aren't shared publicly, TED talks and Vimeo videos.


## Drop-down menus in the sidebar

**Guides and tutorials** and **Tools and software** both have a drop-down in the sidebar. Hover over either to see its categories in a panel beside the sidebar, or click its arrow to open the list underneath. Each list also opens by itself on its own section, and closes when you move to another section. Selecting a category opens it.

The categories come from `GUIDE_AREAS` and `TOOL_AREAS`, with counts, so a new category appears in its menu automatically. The tools list fills in once the tools have loaded from the Tool Finder.

## Pictures on guide cards

Add `image:"…"` to a guide to give its card a picture, for example `image:"../academic-literacy/images/covers/back.jpg"`. A 16:9 picture about 800 × 450 pixels works best. Videos from YouTube and Google Drive get a picture automatically, so they don't need one.


## AI prompting

**AI prompting** has its own section in the sidebar. It holds the AI prompting glossary: a search by word or by outcome ("I want to…"), a prompt builder with the six building blocks, a quiz, the slides with their notes, and downloads.

- The terms are in `const PROMPTING` in `resources/index.html`, copied from `files/07_AI_prompting_glossary_data.json`. To change a term, edit it there (search for the term's name).
- The handout, slides and spreadsheet are in `resources/files/`. The slide pictures are in `resources/images/prompting/slides/` (`s-01.jpg`, `s-02.jpg` …) and the speaker notes are in `const PROMPT_DECK`. If you change the deck, export the slides as pictures (in PowerPoint: **File → Export → JPEG**), rename them to match and update the notes.
- Students' prompt builder text is saved in their own browser only.

You can link straight to it by adding `#prompting` to the Resources page address.
