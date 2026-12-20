# Updating the Home button and footer

The **Futures PlayLab home** button and the footer are the same on every page. They both come from one file, `site/site.js`, so you change them once, here, and every page follows.

Everything you can change is in `const SITE` at the top of `site/site.js`. On GitHub, open the file, select the pencil icon, make your change, then select **Commit changes**.

## What's on every page

- **Home button** (labelled Home, read out as "Futures PlayLab home"): at the top of the sidebar, under the Futures PlayLab name. On a phone it's the house icon next to **Menu** in the top bar, so it's always one tap away. The Home page itself doesn't get the button, because its own menu already starts with Home. Ask Patch (which has no sidebar) shows the button above the chat.
- **Footer**, at the bottom of the page: Home, Site map, and academyEX policies (code of conduct, AI Guidelines, privacy policy, and terms and conditions), with the Futures PlayLab credit line and the year underneath. The year updates itself.

Like every other link between pages, Home and Site map open in a new tab. Google Sites doesn't let an embedded page change the page around it (see "Why the links open in a new tab" in `home/HOW-TO-UPDATE.md`). The Google Site's own menu at the top still moves between pages in the same tab.

## Settings

| Setting | What it is |
|---|---|
| `home` | The published address of the Google Site's Home page. |
| `sitemap` | The published address of the Google Site's **Site map** page (see below). |
| `policies` | academyEX's official policies in the footer: a `label` and a `url` for each. They are the code of conduct (Tikanga), the AI Guidelines, the privacy policy, and the terms and conditions. Practical summaries of them are in Resources > Good practice guidelines, which link back here. academyEX doesn't have a single policies page, so each is listed separately. If academyEX adds a policies page, replace both lines with one, for example `{label: "All academyEX policies", url: "https://academyex.com/…"}`. |
| `credit` | The line at the very bottom. |

## Set up the Site map page (once)

The site map lives on the Home page, at the bottom. The footer's **Site map** link goes to its own page, so students land straight on it.

1. In the Google Sites editor, add a page called **Site map**. Google Sites gives it the address `…/futures-playlab/site-map`. You can hide it from the site's top menu if you like (right-click the page in **Pages** > **Hide from navigation**).
2. Embed this link on it, the same way as the other pages: `https://dvexperiments.github.io/PlayLab-Pages/home/?view=sitemap`. That's the Home page file showing only its site map, so there's just one site map to keep up to date.
3. Publish the site. If Google Sites gave the page a different address, paste it into `sitemap` in `site/site.js`.

The site map's content (the pages and their sections) is still edited on the Home page: see "Site map" in `home/HOW-TO-UPDATE.md`.

## Adding a new page

Put the footer placeholder at the end of the page's `<main>`, and load this file just before Patch, with the page's id:

```html
    <footer class="site-foot" data-site-foot></footer>
  </main>
  …
<script src="../site/site.js" data-page="newpage" defer></script>
<script src="../patch/patch.js" data-page="newpage" defer></script>
```

If you leave the placeholder out, the footer is added at the end of `<main>` anyway (the guide pages work this way, because they draw their content with JavaScript).

## The home icon

The house icon now always means the Futures PlayLab Home page. Each page's own first section in its menu (Overview, Start here, Dashboard) uses a four-squares icon (`overview`) instead, so the two aren't confused. Keep it that way when adding pages.
