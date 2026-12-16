# How to update the Resources page

A plain-language guide for the Futures PlayLab team. Everything is done in the browser on GitHub.

Changes go live within about two minutes. If you don't see a change, refresh with **Ctrl+Shift+R** (Windows) or **Cmd+Shift+R** (Mac).

**Contents**
- [Where everything lives](#where-everything-lives)
- [Editing the page safely](#editing-the-page-safely)
- [Add a guide or tutorial video](#add-a-guide-or-tutorial-video)
- [Add an external resource](#add-an-external-resource)
- [Update tools and software](#update-tools-and-software)
- [Change a policy or add its link](#change-a-policy-or-add-its-link)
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
| Policies and laws | `resources/index.html`, the `POLICIES` list |
| Laws and regulations | `resources/index.html`, the `LAWS` list |
| FAQs | `resources/index.html`, the `FAQS` list |
| "Ask the Futures PlayLab" buttons | `resources/index.html`, `requestForm` in `SETTINGS` |

The "What do you want to do?" search on the Resources home page searches all of these automatically.

---

## Editing the page safely

1. On GitHub, open the `resources` folder, then `index.html`.
2. Click the **pencil icon** to edit.
3. Press **Ctrl+F** (Cmd+F on a Mac) and search for the list name, for example `const GUIDES`.
4. Make your change, then click **Commit changes** twice.

Keep the punctuation as it is: text inside straight double quotes `"like this"`, each entry ending with `},`, and the square and curly brackets left in place. Apostrophes inside text are fine (`"Dylan's guide"`).

---

## Add a guide or tutorial video

Guides are videos or documents made by the Futures PlayLab team, usually stored in Google Drive. A guide can be a single video or a **whole Drive folder** of videos (a "video collection"). Folders are the easiest: add a video to the folder in Drive and it appears on the page straight away, with no editing.

The page currently has three collections: **Making with AI**, **Design thinking** and **Google Sites**.

### How guides are organised

Guides are grouped into six **areas**, shown down the left of the Guides page:

| Area (`area:`) | For guides on… | Planned topics |
|---|---|---|
| Getting started (`"start"`) | Platforms and routines for new students | Using the LMS, Slack basics, Your academyEX Google account, Studying online |
| Academic skills (`"academic"`) | Postgraduate reading, writing and thinking | Academic literacy, Academic writing, Critical reading and note-taking, Referencing and citation (APA), Using AI responsibly in your work |
| Research and inquiry (`"research"`) | Planning and doing research | Writing research questions, Finding and evaluating sources, Literature reviews, Research methods, Research ethics, Analysing data |
| Futures and design methods (`"methods"`) | Ways of thinking used across the programme | Design thinking, Futures thinking, Systems thinking, Prototyping |
| Making with technology (`"making"`) | Creating with AI, video, 3D, code | AI, Video, 3D and XR, Coding |
| Portfolios and presenting (`"portfolio"`) | Showing your work and thinking | Portfolios, Presenting and pitching, Reflective practice |

- An area with no guides doesn't show. Nothing is shown to students as "coming soon".
- Inside an area, guides can be filtered by **topic**, and by **Cultural focus** if any guide there has one.
- The areas are the categories for the whole page, and each has a fixed list of `topics`. Guides, external resources and Made by students all use these topics, so the filters match. To rename an area, change its description or add a topic, search for `const GUIDE_AREAS = [` in `resources/index.html`. To add a whole new area, copy one of the lines in that list and give it a new `id`. Keep each area's `id` the same once guides use it.
- If a guide has no `area`, the page puts it in the area whose topics include its topic, or in a **More guides** area.
- A guide with no link (`url:""`) is hidden until you add one.

### 1. Share the file so students can see it

1. In Google Drive, right-click the video, doc or folder and choose **Share → Share**.
2. Under **General access**, choose **academyEX** (anyone signed in with an academyEX account), or **Anyone with the link**.
3. Click **Copy link**, then **Done**.

If you choose **academyEX**, students need to be signed in to their academyEX Google account to watch (they usually are, inside the Google Site). The preview picture on the card only shows for files shared with **Anyone with the link**. Otherwise the card shows a coloured placeholder, which is fine.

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
| `type` | `"video"`, `"collection"` (a Drive folder) or `"guide"` (a document, slides or web page) |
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

- Open it in a private (incognito) window **and** while signed in to your academyEX Google account. Google Drive folders and Docs must open for anyone at academyEX: in Drive, use **Share → General access → academyEX** (or "Anyone with the link").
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

**A separate form later:** if you make a form just for student submissions, paste its link into `shareForm` in `SETTINGS`. Until then the buttons use `requestForm`.

---

## Update tools and software

The Tools section reads its tools straight from the **Futures PlayLab Tool Finder**, so you keep updating tools exactly as before:

1. Edit your `tools.xlsx` workbook.
2. Upload it to the `data` folder of the `PlayLab-Tool-Finder` repo.
3. Wait for its build to finish (Actions tab).

The Resources page picks up the changes automatically, including new categories and cover images. The Tool Finder's own README explains the workbook columns and cover images.

If the Tool Finder ever moves to a new address, change `toolFinder` in `SETTINGS`.

---

## Change a policy or add its link

In `resources/index.html`, search for `const POLICIES = [`.

- Change the `summary` or the `points` (each point is in quotes, separated by commas).
- Paste the full policy's address between the quotes after `link:`. Until then, the card tells students to email the Futures PlayLab team for it.
- Copy a whole entry (from `{title:` to `},`) to add another policy. `ico` can be `spark`, `copy`, `access` or `shield`. `tone` can be `lilac`, `peach`, `mint`, `sky` or `butter`.

The AI guidelines, Tikanga (code of conduct) and privacy policy cards link to the full documents. The Copyright card's button jumps to the copyright laws further down the page. Accessibility doesn't have a link yet.

To make a card's button jump to a group of laws instead of a policy document, leave `link:""` and add `more:"copyright"` (or `"other"`) and `moreLabel:"Button text"`. These are summaries: ask the policy owner to check the wording before launch.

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


## Guides menu in the sidebar

Hover over **Guides and tutorials** in the sidebar to see every area in a panel beside it, or click its arrow to open the list of areas underneath. The list also opens by itself on the Guides page. The areas come from `GUIDE_AREAS`, so a new area appears in the menu automatically.

## Pictures on guide cards

Add `image:"…"` to a guide to give its card a picture, for example `image:"../academic-literacy/images/covers/back.jpg"`. A 16:9 picture about 800 × 450 pixels works best. Videos from YouTube and Google Drive get a picture automatically, so they don't need one.


## AI prompting

**AI prompting** has its own section in the sidebar. It holds the AI prompting glossary: a search by word or by outcome ("I want to…"), a prompt builder with the six building blocks, a quiz, the slides with their notes, and downloads.

- The terms are in `const PROMPTING` in `resources/index.html`, copied from `files/07_AI_prompting_glossary_data.json`. To change a term, edit it there (search for the term's name).
- The handout, slides and spreadsheet are in `resources/files/`. The slide pictures are in `resources/images/prompting/slides/` (`s-01.jpg`, `s-02.jpg` …) and the speaker notes are in `const PROMPT_DECK`. If you change the deck, export the slides as pictures (in PowerPoint: **File → Export → JPEG**), rename them to match and update the notes.
- Students' prompt builder text is saved in their own browser only.

You can link straight to it by adding `#prompting` to the Resources page address.
