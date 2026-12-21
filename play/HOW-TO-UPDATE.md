# Updating the Play page

## How the page is organised

Play follows one path, shown on **Start here**: **Discover** a tool, **Experiment** with it, **Reflect** on a Studio Card, then **Apply** it in your own work.

- **Start here** explains what Play is for, walks through the four steps, then shows the four **tool categories**, each with its tools, followed by the Studio Card.
- **Experiment with tools** lists every tool. Choosing a category shows its explanation above the tools.
- **Each tool's page** opens with the same structure as the categories, then the tool itself, then more ideas, good-to-know notes and a prompt to reflect.

Every category and every tool uses the same four parts. Keep them when you add or edit one:

| Part | Category field | Tool field |
|---|---|---|
| What are these tools? / What is it? | `what` | `about` |
| Why experiment with them? / with it? (why it's included) | `why` | `why` |
| How can they support your MTF journey? | `mtf` | `mtf` |
| Try this: one small, concrete first activity | `try` | `try` |

Write in the site's voice: say what to do, be supportive ("you might", "try"), and don't say what an assessment requires. Point to pillars or the weekly focus in My Journey (for example "Part 1, week 6") rather than to assessments.

The page and section ids haven't changed (the tools list is still `#playground`), so older links still work.

Everything you can change is in the `<script>` near the bottom of `play/index.html`. On GitHub, open the file, select the pencil icon to edit, make your change, then select **Commit changes**. The page updates within a minute or two.

## Add a tool

1. Find `const TOOLS = [`.
2. Copy an existing tool, from `{id:` to the closing `},`, and paste it where you want the new tool to appear. The order in the list is the order on the page.
3. Change the details:

| Field | What to put |
|---|---|
| `id` | A short name in lower case with dashes, e.g. `"sound-garden"`. It becomes the page address (`#tool-sound-garden`), so don't change it once people have shared links. |
| `name` | The tool's name. |
| `theme` | The category: `"systems"`, `"signals"`, `"futures"` or `"make"` (see **Tool categories** below). |
| `image` | A cover picture, e.g. `"images/sound-garden.jpg"`. Optional. |
| `url` | The tool's web address. It opens inside the page and also in a new tab with **Open full page**. |
| `tagline` | One short line for the tool's card. |
| `about` | **What is it?** A sentence or two on what the tool does. |
| `why` | **Why experiment with it?** Why it's included and what it helps you see. Starting with "It's here because…" works well. |
| `mtf` | **How can it support your MTF journey?** When in the programme it's useful, or which pillar it connects to. |
| `try` | **Try this:** the first thing to do when you open the tool. One short, concrete activity. |
| `ideas` | **More ways to experiment:** each one a short sentence in quotes, separated by commas. |
| `know` | Good to know: how work is saved, privacy, limits. |
| `pairs` | The `id`s of tools that go well with this one, e.g. `["ripple-map","formicarium"]`. Optional. |
| `allow` | Browser permissions the tool needs to work inside the page, e.g. `"geolocation"` or `"camera; microphone"`. Optional. |

The tool appears automatically under its category on Start here, in Experiment with tools and in the sidebar.

To remove a tool, delete everything from its `{id:` to its closing `},`.

### Will the tool work inside the page?

Tools hosted on GitHub Pages work. Some other websites refuse to be shown inside another page. If you see a blank box or a "refused to connect" message, that site doesn't allow it. Link to it from the Resources page instead.

## Cover pictures

Upload a picture to the `play/images` folder (**Add file → Upload files**) and put its name in the tool's `image` field. A screenshot of the tool's opening screen works best, 16:10 and about 800 × 500 pixels. If there's no picture, or it can't load, the card shows a tile in the category's colour, with its icon.

## Tool categories

The four categories are in `const THEMES = [`: Think in systems (orange), Read the signals (blue), Imagine futures (green) and Make and remix (purple). Each one has a `name`, a short `about` line (used in search and by Patch), the four parts above (`what`, `why`, `mtf`, `try`) and a `colour`.

**Colours:** `orange`, `blue`, `purple` or `green`, defined in `CAT_COLOURS` in the script. All four are now in use. Each category has its own colour, used on its cards, tiles, labels, filter chips and sidebar dots. These colours are kept separate from the Start here cycle, which is white, so students don't read the cycle's steps as categories. Give each category a different colour. If you need a fifth, add it to `CAT_COLOURS` with a soft background (`c`), text colour (`ci`), accent (`ca`) and a light dot for the blue sidebar (`cd`).

To add a category, copy one, give it a new `id` and colour, fill in all four parts, then use that `id` in a tool's `theme`. Each category's icon is in `ICONS` under the same name as its `id` (for example `futures`). A category without one shows a plain grid icon.

## The Studio Card

The Studio Card's address is `studioCard` in `SETTINGS`. **Reflect on this** on a tool's page opens the Studio Card with the tool's name already in its **Tools** field. That only works with the updated Studio Card (`Studio-Card/index.html`, which reads `?tools=` from its address). Without it, the Studio Card still opens, just with that field empty.

## Good to know

- Only one tool runs at a time. Leaving a tool's page stops it, including any sound.
- Some browsers don't keep work saved inside an embedded tool. That's why every tool has **Open full page**, and the Studio Card tips suggest saving a draft.
- On phones, each tool's page suggests opening the full page, since there's more room.
