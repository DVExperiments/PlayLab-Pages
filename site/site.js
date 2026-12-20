/* ============================================================
   Futures PlayLab · site-wide Home button and footer
   Every page loads this file, so the Home button and the footer
   are the same everywhere. Change them here, once.
   See site/HOW-TO-UPDATE.md.

   On each page:
     <script src="../site/site.js" data-page="resources" defer></script>
   data-page="home" is the Home page itself: it gets no Home button
   (its own menu already has Home), and its footer links scroll
   within the page instead of opening a new tab.
   ============================================================ */

const SITE = {
  // The Home page of the published Google Site
  home: "https://sites.google.com/academyex.com/futures-playlab/home",
  // The Site map page of the Google Site. Embed this on it:
  //   https://YOUR-USERNAME.github.io/playlab-pages/home/?view=sitemap
  sitemap: "https://sites.google.com/academyex.com/futures-playlab/site-map",
  // academyEX's official policies. academyEX doesn't have a single policies
  // page, so each one is listed. If one is added later, replace these with a
  // single line pointing to it. Practical summaries (Good practice guidelines)
  // are on the Resources page and link back to these.
  policies: [
    {label: "Code of conduct (Tikanga)", url: "https://academyex-cms-assets.s3.ap-southeast-2.amazonaws.com/academyex-tikanga-(code-of-conduct)-(v3.1).pdf"},
    {label: "AI Guidelines", url: "https://docs.google.com/document/d/1sPK2v6U71_Az5G0GrErvgBUBEU-biVUOmYmIz04Xx7U/edit"},
    {label: "Privacy policy", url: "https://academyex.com/privacy-policy"},
    {label: "Terms and conditions", url: "https://academyex.com/terms-conditions"}
  ],
  // The line at the very bottom. The year updates itself.
  credit: "Futures PlayLab · Master of Technological Futures · academyEX"
};

/* ============================================================
   You shouldn't need to change anything below this line.
   ============================================================ */
(function(){
  const me = document.currentScript;
  const params = new URLSearchParams(location.search);
  const page = (me && me.dataset.page) || "";
  const isHome = page === "home";
  const isSitemap = isHome && params.get("view") === "sitemap";

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6z"/>'
  };
  const ok = u => /^https?:\/\//.test(String(u || "").trim());
  // Google Sites won't let an embedded page change the page around it, so
  // links to other pages of the site open in a new tab (as on every page).
  const ext = u => ok(u) ? `href="${esc(u)}" target="_blank" rel="noopener"` : `aria-disabled="true" class="is-off"`;
  const smooth = () => matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

  /* ---------- Styles ---------- */
  const css = `
.home-btn{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.16);color:#fff;font-family:var(--body,inherit);font-weight:700;font-size:14.5px;line-height:1.2;text-decoration:none}
.home-btn svg{width:19px;height:19px;flex:none}
.home-btn:hover{background:rgba(255,255,255,.28)}
.home-btn:focus-visible{outline:3px solid #fff;outline-offset:1px}
.home-btn.is-off{opacity:.55;cursor:default}
@media (max-width:900px){
  .side-top .home-btn{margin:0 0 0 auto;padding:0;width:44px;min-height:44px;justify-content:center;border-radius:999px;flex:none}
  .side-top .home-btn span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
}
.home-bar{display:flex;margin-bottom:14px}
.home-bar .home-btn{margin:0;background:var(--blue-deep,#2A62C9)}
.home-bar .home-btn:hover{background:var(--blue,#4C85ED)}
.home-bar .home-btn:focus-visible{outline-color:var(--blue,#4C85ED);outline-offset:2px}
.site-foot{border-top:1px solid var(--line,#E3E3E3);margin-top:6px;padding:16px 4px 6px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;font-family:var(--body,inherit)}
.site-foot nav{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 22px;font-size:14px}
.site-foot a{display:inline-flex;align-items:center;gap:6px;color:var(--blue-deep,#2A62C9);font-weight:600;text-decoration:none;padding:4px 2px;border-radius:6px}
.site-foot a svg{width:16px;height:16px;flex:none}
.site-foot a[href]:hover{text-decoration:underline}
.site-foot a:focus-visible{outline:3px solid var(--blue,#4C85ED);outline-offset:2px}
.site-foot a[aria-current="page"]{color:var(--ink,#000)}
.site-foot a.is-off{color:var(--ink-3,#6B6B6B);cursor:default}
.site-foot .sf-group{display:inline-flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:2px 12px}
.site-foot .sf-label{display:inline-flex;align-items:center;gap:6px;color:var(--ink-2,#4A4A4A);font-weight:600}
.site-foot .sf-label svg{width:16px;height:16px}
.site-foot .sf-credit{font-size:12.5px;color:var(--ink-3,#6B6B6B);margin:0}
.site-foot .sf-note{font-size:12px;color:var(--ink-3,#6B6B6B);margin:0}
.site-foot .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
@media (max-width:900px){.site-foot{padding-bottom:84px}}   /* clear of the Ask Patch button */`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------- Home button ---------- */
  // Top of the sidebar on every page except Home. On phones it sits in the
  // top bar next to Menu, so it's always one tap away.
  function homeButton(){
    const a = document.createElement("a");
    a.className = "home-btn";
    a.innerHTML = `${svg(ICON.home)}<span>Home</span>`;
    if(ok(SITE.home)){
      a.href = SITE.home; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", "Futures PlayLab home (opens in a new tab)");
    }else{
      a.classList.add("is-off"); a.setAttribute("aria-disabled", "true");
    }
    return a;
  }
  if(!isHome){
    const side = document.querySelector(".side");
    if(side){
      const top = side.querySelector(".side-top");
      const brand = side.querySelector(".brand");
      const burger = top && top.querySelector(".burger");
      if(top) top.insertBefore(homeButton(), burger || null);
      else if(brand) brand.after(homeButton());
      else side.prepend(homeButton());
    }else{
      // Pages without a sidebar (Ask Patch): a Home button above the content
      const host = document.querySelector("main") || document.body;
      const bar = document.createElement("div");
      bar.className = "home-bar";
      bar.appendChild(homeButton());
      host.prepend(bar);
    }
  }

  /* ---------- Footer ---------- */
  let foot = document.querySelector("[data-site-foot]");
  if(!foot){
    // Pages that draw their content with JavaScript (the guides) have no
    // footer in the HTML: add one at the end of <main>, and put it back
    // whenever the page redraws its content.
    foot = document.createElement("footer");
    foot.className = "site-foot";
    const host = document.querySelector("main") || document.body;
    host.appendChild(foot);
    new MutationObserver(() => { if(host.lastElementChild !== foot) host.appendChild(foot); })
      .observe(host, {childList:true});
  }
  foot.classList.add("site-foot");

  const homeLink = isHome && !isSitemap
    ? `<a href="#top" data-sf="top" aria-current="page">${svg(ICON.home)}Home</a>`
    : `<a ${ext(SITE.home)}>${svg(ICON.home)}Home${ok(SITE.home) ? '<span class="sr-only"> (opens in a new tab)</span>' : ""}</a>`;
  const mapLink = isSitemap
    ? `<a href="#top" data-sf="top" aria-current="page">${svg(ICON.map)}Site map</a>`
    : isHome && document.getElementById("sitemap")
      ? `<a href="#sitemap" data-sf="sitemap">${svg(ICON.map)}Site map</a>`
      : `<a ${ext(SITE.sitemap)}>${svg(ICON.map)}Site map${ok(SITE.sitemap) ? '<span class="sr-only"> (opens in a new tab)</span>' : ""}</a>`;
  const pols = (SITE.policies || []).filter(p => p && p.label);
  const polLinks = pols.length
    ? `<span class="sf-group"><span class="sf-label">${svg(ICON.shield)}academyEX policies:</span>${pols.map(p => `<a ${ext(p.url)}>${esc(p.label)}${ok(p.url) ? '<span class="sr-only"> (opens in a new tab)</span>' : ""}</a>`).join("")}</span>`
    : "";

  foot.innerHTML = `
    <nav aria-label="Footer">${homeLink}${mapLink}${polLinks}</nav>
    <p class="sf-note">Links to other pages open in a new tab.</p>
    <p class="sf-credit">${esc(SITE.credit)} · ${new Date().getFullYear()}</p>`;

  foot.addEventListener("click", e => {
    const a = e.target.closest("[data-sf]");
    if(!a) return;
    e.preventDefault();
    if(a.dataset.sf === "top"){ window.scrollTo({top:0, behavior:smooth()}); return; }
    const el = document.getElementById(a.dataset.sf);
    if(el) el.scrollIntoView({behavior:smooth(), block:"start"});
  });
})();
