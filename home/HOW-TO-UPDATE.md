# Updating the home page

Everything you can change is in the `<script>` near the bottom of `home/index.html`. On GitHub, open the file, select the pencil icon, make your change, then select **Commit changes**.

## Connect the page links (do this first)

Until this is set, the sidebar and the "Start exploring" tiles are greyed out ("Link coming soon").

1. Publish the Google Site if you haven't already (**Publish** in the top right of the Google Sites editor).
2. Open the published site and go to any page other than Home, e.g. Resources. Copy its address from the browser. It looks like:
   `https://sites.google.com/academyex.ac.nz/futures-playlab/resources`
3. Remove the page name from the end, keeping the slash:
   `https://sites.google.com/academyex.ac.nz/futures-playlab/`
4. Paste that into `siteAddress` in `SETTINGS`:
   ```js
   siteAddress: "https://sites.google.com/academyex.ac.nz/futures-playlab/",
   ```

Each page's address is built from `siteAddress` plus its `slug` in `PAGES`. Google Sites makes the slug from the page name in lower case with dashes, so "What's On" becomes `whats-on` and "My Journey" becomes `my-journey`.

If a page's address doesn't follow that pattern (for example you renamed it, or it sits under another page), open it on the published site, copy its full address, and paste it into that page's `url` field. The `url` is used instead of the slug.

Don't use the links from the Google Sites editor (the ones with `/u/0/d/` and `/preview`). Only people who can edit the site can open those.

### Why the links open in a new tab

Google Sites shows embedded pages in a protected box that isn't allowed to change the page around it. A link that tries to open in the same tab does nothing at all. So links from this page to other pages of the site open in a new tab instead. The site's own menu at the top still moves between pages in the same tab.

## Change a page's description or order

Edit `PAGES`. The order in the list is the order in the sidebar and the tiles. `about` is the description on its tile. Set `tile:false` to show a page in the sidebar only.

## Coming up and In tech news

These lists read the same files as the What's On page (`whats-on/data/events.json` and `news.json`), which update automatically every few hours. There's nothing to do here. If those files don't exist yet, both boxes show a short note pointing to the What's On page instead. Change `showEvents` and `showNews` to show more or fewer.

## Pillars, address and year

`PILLARS` holds the five pillars (keep them the same as the About page). `address` in `SETTINGS` sets the visit panel.

The footer (Home, Site map, academyEX policies and the credit line) is the same on every page and comes from `site/site.js`: see `site/HOW-TO-UPDATE.md`. Its year updates itself.

## Site map

The site map at the bottom of the page lists every page and the sections on it. People can select a page or a section to go there, or type in **Where do I find…** (for example "fees" or "Slack") to highlight where something lives.

- **Links** come from `PAGES`, so there's nothing extra to set up. Other pages open in a new tab, for the reason above. Sections of the Home page itself scroll to that part of the page.
- **Sections** are in `const SITEMAP`, one block per page. Each section has a `label` (its name in that page's menu) and `words` (extra search words, because people type "fees", not "Visit and contact").
- **To add a section:** copy a line inside the right page's block, then change `label` and `words`. Keep the comma between lines.
- **To add a page:** add it to `PAGES` first, then add a block to `SITEMAP` with the same `page` id.
- **If you rename a section on another page** (for example in Resources), change its `label` here too so the two match.

### The Site map page

The Google Site's **Site map** page embeds this same file with `?view=sitemap` on the end (`…/home/?view=sitemap`). It then shows only the site map and the footer, so you only keep one site map up to date. The **Site map** link in every page's footer goes there. Setup steps are in `site/HOW-TO-UPDATE.md`.

### Adding the site map to another page later

The site map is one self-contained block, so it can be copied to the other pages' footers once the team is happy with it. On the other page you need:

1. The **Site map** CSS (search for `Site map (footer)` in the `<style>`).
2. The `<section class="card sitemap" …>` block, just above the page footer.
3. The `search` icon in `ICONS`, plus `SITEMAP`, `smNorm` and `renderSitemap()` from the `<script>`, and a call to `renderSitemap()` where the page starts up.
4. That page's own `PAGES` list and `CURRENT` value, so "You are here" shows on the right page.
