// Fetches the tech news feeds and saves them as a JSON file the What's On
// page (and the Home page's "In tech news") reads. Run by GitHub Actions on a
// schedule (.github/workflows/update-whats-on.yml). You don't need to run
// it yourself.
//
// To change the news sources, edit FEEDS below.

process.env.TZ = "UTC";

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { XMLParser } from "fast-xml-parser";

// ---------------------------------------------------------------
// SETTINGS
// ---------------------------------------------------------------
const FEEDS = [
  { source: "The Verge",       url: "https://www.theverge.com/rss/index.xml" },
  { source: "WIRED",           url: "https://www.wired.com/feed/rss" },
  { source: "MIT Tech Review", url: "https://www.technologyreview.com/feed/" },
  { source: "Ars Technica",    url: "https://feeds.arstechnica.com/arstechnica/index" }
];
const PER_SOURCE = 12;          // stories kept from each source

// ---------------------------------------------------------------
const here = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(here, "..", "data");
const UA = { "User-Agent": "PlayLab-WhatsOn/1.0 (+https://github.com)" };

const stripHTML = s => String(s ?? "")
  .replace(/<br\s*\/?>/gi, "\n").replace(/<\/p>/gi, "\n").replace(/<[^>]+>/g, "")
  .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">")
  .replace(/&quot;/g, '"').replace(/&#39;|&#8217;|&rsquo;/g, "'").replace(/&#8216;|&lsquo;/g, "'")
  .replace(/&#8220;|&#8221;|&ldquo;|&rdquo;/g, '"').replace(/&#8211;|&ndash;/g, "–").replace(/&#8212;|&mdash;/g, "—")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
const clip = (s, n) => s.length > n ? s.slice(0, n).replace(/\s+\S*$/, "") + "…" : s;
const text = v => typeof v === "object" && v !== null ? (v["#text"] ?? v.val ?? "") : (v ?? "");

async function readJSON(file){
  try { return JSON.parse(await fs.readFile(path.join(DATA, file), "utf8")); } catch { return null; }
}
async function writeIfChanged(file, payload, key){
  const old = await readJSON(file);
  if(old && JSON.stringify(old[key]) === JSON.stringify(payload[key])){
    console.log(`${file}: no changes`);
    return;
  }
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(path.join(DATA, file), JSON.stringify(payload, null, 1) + "\n");
  console.log(`${file}: saved ${payload[key].length} items`);
}

// ---------------- News ----------------
const xml = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@", textNodeName: "#text", cdataPropName: false, processEntities: true, htmlEntities: true });
const arr = v => v == null ? [] : Array.isArray(v) ? v : [v];
function imageOf(item){
  const cands = [
    ...arr(item["media:content"]).map(m => m?.["@url"]),
    ...arr(item["media:thumbnail"]).map(m => m?.["@url"]),
    ...arr(item["media:group"]).flatMap(g => arr(g?.["media:content"]).map(m => m?.["@url"])),
    ...arr(item.enclosure).filter(e => /image/.test(e?.["@type"] || "image")).map(e => e?.["@url"])
  ].filter(Boolean);
  if(cands.length) return cands[0];
  const html = text(item["content:encoded"]) || text(item.content) || text(item.description) || text(item.summary);
  const m = String(html).match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : "";
}
async function feed({ source, url }){
  const res = await fetch(url, { headers: UA });
  if(!res.ok) throw new Error(`${source} returned ${res.status}`);
  const doc = xml.parse(await res.text());
  const items = doc.rss ? arr(doc.rss.channel?.item) : arr(doc.feed?.entry);
  return items.slice(0, PER_SOURCE).map(it => {
    const link = doc.rss ? text(it.link) : (arr(it.link).find(l => !l["@rel"] || l["@rel"] === "alternate")?.["@href"] || "");
    const date = new Date(text(it.pubDate) || text(it.published) || text(it.updated) || text(it["dc:date"]) || Date.now());
    const summary = clip(stripHTML(text(it.description) || text(it.summary) || text(it["content:encoded"]) || text(it.content)), 220);
    return { title: stripHTML(text(it.title)), link, date: isNaN(date) ? new Date().toISOString() : date.toISOString(), summary, image: imageOf(it), source };
  }).filter(s => s.title && /^https?:\/\//.test(s.link));
}

// ---------------- Run ----------------
let failed = 0;

const previous = (await readJSON("news.json"))?.stories || [];
const stories = [];
for(const f of FEEDS){
  try { stories.push(...await feed(f)); }
  catch(e){ failed++; console.error("News:", e.message, "(keeping the last saved stories)"); stories.push(...previous.filter(s => s.source === f.source)); }
}
stories.sort((a, b) => b.date.localeCompare(a.date));
if(stories.length) await writeIfChanged("news.json", { updated: new Date().toISOString(), sources: FEEDS.map(f => f.source), stories }, "stories");

if(failed) console.log(`Finished with ${failed} problem(s). The page keeps showing the last saved data for anything that failed.`);
