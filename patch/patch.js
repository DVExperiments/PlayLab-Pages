/* ============================================================
   PATCH: the Futures PlayLab helper
   Add Patch to a page with one line, before </body>:
     <script src="../patch/patch.js" data-page="resources" defer></script>
   data-page is the page's name in PATCH_PAGES (patch-answers.js).
   The Ask Patch page uses data-mode="page" instead of the widget.
   Settings and written answers are in patch-answers.js; you shouldn't
   need to edit this file. See patch/HOW-TO-UPDATE.md.
   ============================================================ */
(function(){
  "use strict";
  const me = document.currentScript;
  if(!me || window.__patchLoaded) return;
  window.__patchLoaded = true;
  const BASE = new URL(".", me.src).href;         // …/patch/
  const ROOT = new URL("../", me.src).href;       // the repository's site root
  const PAGE = me.dataset.page || "";
  const MODE = me.dataset.mode || "widget";
  const EMBEDDED = (() => { try{ return window.self !== window.top; }catch(e){ return true; } })();
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CACHE_KEY = "patch-index-v12", CACHE_HOURS = 6;

  /* ---------- Load the settings and answers, then start ---------- */
  // Load the settings and answers, then the concepts (Patch still works without them)
  const s = document.createElement("script");
  s.src = BASE + "patch-answers.js";
  s.onload = () => { const c = document.createElement("script"); c.src = BASE + "patch-concepts.js"; c.onload = c.onerror = start; document.head.appendChild(c); };
  s.onerror = () => console.warn("Patch: couldn't load patch-answers.js");
  document.head.appendChild(s);

  let SET, PAGES, DISCLAIMER;
  function start(){
    SET = window.PATCH_SETTINGS || {};
    DISCLAIMER = SET.disclaimer || "This assistant helps you find information available on the Futures PlayLab website. It is not a generative AI chatbot and does not have access to the LMS or your personal student information.";
    PAGES = window.PATCH_PAGES || {};
    injectCSS();
    if(MODE === "page") mountPage();
    else if(!(SET.showOn || []).length || (SET.showOn || []).includes(PAGE)) mountWidget();
  }

  /* ============================================================
     SEARCH ENGINE
     ============================================================ */
  const STOP = new Set(("a an the i im i'm me my we our us you your is are was were be been am to of in on for and or with at by from it its this that these those can could do does did how what what's whats which why there here please help need want get find about any some just should would will into out up so if then than as tell show know let like mean means meaning").split(" "));
  const esc = t => String(t ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const flat = t => String(t ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[’‘]/g, "'");
  let SYN = new Map(), PHRASES = [];
  function stem(w){
    if(w.length > 5 && w.endsWith("ies")) return w.slice(0, -3) + "y";
    if(w.length > 5 && w.endsWith("ing")) return w.slice(0, -3);
    if(w.length > 4 && w.endsWith("ed")) return w.slice(0, -2);
    if(w.length > 4 && /(ses|xes|ches|shes)$/.test(w)) return w.slice(0, -2);
    if(w.length > 3 && w.endsWith("s") && !w.endsWith("ss")) return w.slice(0, -1);
    return w;
  }
  function buildSynonyms(){
    SYN = new Map(); PHRASES = [];
    (window.PATCH_SYNONYMS || []).forEach(group => {
      const head = stem(flat(group[0]).replace(/[^a-z0-9]+/g, ""));
      group.forEach(w => {
        const f = flat(w).trim();
        if(/\s/.test(f) || /[^a-z0-9]/.test(f.replace(/\s/g, ""))) PHRASES.push([new RegExp("\\b" + f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "\\b", "g"), " " + head + " "]);
        else { SYN.set(f, head); SYN.set(stem(f), head); }
      });
    });
    PHRASES.sort((a, b) => b[0].source.length - a[0].source.length);
  }
  function tokens(text){
    // "IT" (capitals) means IT support, not "it"; "Part 3" and "week 5" stay together
    let t = " " + flat(String(text ?? "").replace(/\bIT\b/g, " ithelp ")).replace(/\b(part|week|pillar|step|gen)\s+(\d{1,3})\b/g, "$1$2") + " ";
    PHRASES.forEach(([re, rep]) => { t = t.replace(re, rep); });
    return t.split(/[^a-z0-9]+/).filter(w => w && !STOP.has(w)).map(w => SYN.get(w) || SYN.get(stem(w)) || stem(w));
  }
  function edit1(a, b){   // true if a and b differ by at most one edit
    if(Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, d = 0;
    while(i < a.length && j < b.length){
      if(a[i] === b[j]){ i++; j++; continue; }
      if(++d > 1) return false;
      if(a.length > b.length) i++; else if(b.length > a.length) j++; else { i++; j++; }
    }
    return d + (a.length - i) + (b.length - j) <= 1;
  }

  let ENTRIES = [], IDF = new Map(), ready = null;
  function indexEntries(list){
    buildSynonyms();
    ENTRIES = list.map((e, i) => {
      const map = new Map();
      const add = (txt, w) => tokens(txt).forEach(t => { if((map.get(t) || 0) < w) map.set(t, w); });
      add(e.title, 3); (e.q || []).forEach(q => add(q, 3)); add(e.words || "", 2); add(e.text || "", 1);
      return {...e, i, map, phr:(e.q || [e.title]).map(q => flat(q).replace(/[^a-z0-9 ]/g, "").trim())};
    });
    const df = new Map();
    ENTRIES.forEach(e => e.map.forEach((_, t) => df.set(t, (df.get(t) || 0) + 1)));
    IDF = new Map([...df].map(([t, n]) => [t, Math.log(1 + ENTRIES.length / n)]));
  }
  function search(query, n = 4){
    const qt = [...new Set(tokens(query))];
    const qflat = flat(query).replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
    if(!qt.length) return [];
    const res = [];
    for(const e of ENTRIES){
      let sc = 0, hit = 0;
      for(const t of qt){
        let w = e.map.get(t) || 0, idf = IDF.get(t) || Math.log(1 + ENTRIES.length);
        if(!w && t.length >= 5){ for(const [k, kw] of e.map){ if(k.length >= 4 && edit1(t, k)){ w = kw * .6; idf = IDF.get(k) || idf; break; } } }
        if(w){ sc += w * idf; hit++; }
      }
      if(!hit) continue;
      const cov = hit / qt.length;
      sc = sc * (.35 + .65 * cov) * (e.boost || 1);
      if(e.phr.some(p => p && (p === qflat || (qflat.length > 8 && p.includes(qflat))))) sc += 12;
      res.push({e, sc, cov});
    }
    return res.sort((a, b) => b.sc - a.sc).slice(0, n);
  }

  /* ============================================================
     KNOWLEDGE: written answers + the lists on each PlayLab page
     ============================================================ */
  function stripMd(t){ return String(t || "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"); }
  function mdLinks(t, page){ return [...String(t || "").matchAll(/\[([^\]]+)\]\(#([\w-]+)\)/g)].map(m => ({page, view:m[2], label:m[1]})); }
  // Pull `const NAME = …;` blocks out of a page's source and evaluate them
  function grab(src, name){
    const m = new RegExp("(?:^|\\n)const " + name + "\\s*=\\s*").exec(src);
    if(!m) return null;
    let i = m.index + m[0].length, depth = 0, q = null, start = i;
    for(; i < src.length; i++){
      const c = src[i], n = src[i + 1];
      if(q){ if(c === "\\"){ i++; continue; } if(c === q) q = null; continue; }
      if(c === '"' || c === "'" || c === "`"){ q = c; continue; }
      if(c === "/" && n === "/"){ i = src.indexOf("\n", i); if(i < 0) break; continue; }
      if(c === "/" && n === "*"){ i = src.indexOf("*/", i + 2) + 1; continue; }
      if(c === "[" || c === "{" || c === "(") depth++;
      else if(c === "]" || c === "}" || c === ")") depth--;
      else if(c === ";" && depth === 0) break;
    }
    return "const " + name + " = " + src.slice(start, i) + ";";
  }
  function evalConsts(src, names){
    const parts = names.map(n => [n, grab(src, n)]).filter(([, c]) => c);
    try{ return new Function(parts.map(p => p[1]).join("\n") + "\nreturn {" + parts.map(p => p[0]).join(",") + "};")(); }
    catch(e){
      const out = {};
      parts.forEach(([n, c]) => { try{ out[n] = new Function(c + "\nreturn " + n + ";")(); }catch(err){} });
      return out;
    }
  }
  // The written text of a page whose sections are in its HTML: one entry per heading
  function pageText(src, page){
    const out = [];
    try{
      const doc = new DOMParser().parseFromString(src, "text/html");
      doc.querySelectorAll('section.view[id^="view-"]').forEach(sec => {
        const view = sec.id.slice(5);
        sec.querySelectorAll("h2, h3, h4").forEach(h => {
          const title = h.textContent.replace(/\s+/g, " ").trim();
          if(!title || title.length > 80) return;
          let text = "", n = h.nextElementSibling;
          while(n && !/^H[1-4]$/.test(n.tagName) && text.length < 600){ if(!n.querySelector("h2, h3, h4")) text += " " + n.textContent; n = n.nextElementSibling; }
          if(!text.trim() && h.parentElement){ text = h.parentElement.textContent.replace(h.textContent, ""); }
          text = text.replace(/\s+/g, " ").trim().slice(0, 600);
          if(text.length < 30) return;
          const cut = text.length >= 600 ? text.slice(0, text.lastIndexOf(". ") + 1 || 600) : text;
          out.push({title, q:[title], text:cut, src:"About page", boost:.9, links:[{page, view, label:(sec.querySelector("h1") || h).textContent.trim()}]});
        });
      });
    }catch(e){}
    return out;
  }
  const viewsOf = (d, page, boost = 1.05) => (d.VIEWS || []).filter(v => v.label).map(v => ({title:`${PAGES[page] ? PAGES[page].name : page}: ${v.label}`, q:[v.label], text:v.desc || "", src:"Section", boost, links:[{page, view:v.id, label:v.label}]}));

  const SOURCES = [
    {page:"resources", file:"resources/index.html", consts:["LMS_LINKS","COMMUNITY_PAGE","ABOUT_PAGE","ACADEMIC_LITERACY","FUTURES_METHODS","PORTFOLIOS_PRESENTING","GUIDES","EXTERNAL","STUDENT","POLICIES","LAWS","FAQS","PROMPTING","VIEWS"], build(d){
      const out = viewsOf(d, "resources");
      (d.LAWS || []).forEach(g => {
        out.push({title:`${g.group}: the rules`, q:[g.group], text:g.intro, words:"law laws rules legal " + g.group, src:"Laws", boost:.95, links:[{page:"resources", view:"policies", label:"Good practice guidelines"}]});
        (g.links || []).forEach(([t, org, desc, url]) => out.push({title:t, text:`${desc} (${org})`, words:"law legal rules " + g.group + " " + g.intro, src:"Laws", boost:.9, links:[/^https?:/.test(url || "") ? {url, label:`Open on ${org}`} : null, {page:"resources", view:"policies", label:"Good practice guidelines"}].filter(Boolean)}));
      });
      (d.STUDENT || []).filter(x => !x.sample).forEach(x => out.push({title:x.title, text:`${x.summary} Shared by ${x.by}${x.gen ? ", " + x.gen : ""}.`, words:"student made resource " + (x.topic || ""), src:"Student resource", boost:.85, links:[/^https?:/.test(x.url || "") ? {url:x.url, label:"Open " + x.title} : null, {page:"resources", view:"student", label:"Student resources"}].filter(Boolean)}));
      (d.FAQS || []).forEach(g => (g.items || []).forEach(([q, a]) => out.push({title:q, q:[q], text:stripMd(a), words:g.group, src:"FAQ", boost:1.12, links:[...mdLinks(a, "resources"), {page:"resources", view:"faqs", label:"FAQs"}]})));
      (d.GUIDES || []).filter(g => g.lms && !/^https?:/.test(g.url || "")).forEach(g => out.push({title:g.title, text:`${g.summary} This video series is moving to the LMS.`, words:[g.topic, g.area, "video videos tutorial lms"].join(" "), src:"Guide", boost:.95, links:[{page:"resources", view:"guides", label:"Guides and tutorials"}]}));
      (d.GUIDES || []).filter(g => g.url && g.url !== "#").forEach(g => {
        let l = /^https?:/.test(g.url || "") ? {url:g.url, label:"Open " + g.title} : null;
        if(l && d.ACADEMIC_LITERACY && g.url.startsWith(d.ACADEMIC_LITERACY)) l = {page:"academic", view:(g.url.split("#")[1] || "start"), label:g.title};
        if(l && d.FUTURES_METHODS && g.url.startsWith(d.FUTURES_METHODS)) l = {page:"methods", view:(g.url.split("#")[1] || "start"), label:g.title};
        if(l && d.PORTFOLIOS_PRESENTING && g.url.startsWith(d.PORTFOLIOS_PRESENTING)) l = {page:"portfolio", view:(g.url.split("#")[1] || "start"), label:g.title};
        out.push({title:g.title, text:g.summary, words:[g.topic, g.area, "guide tutorial"].join(" "), src:"Guide", boost:.95, links:[l, {page:"resources", view:"guides", label:"Guides and tutorials"}].filter(Boolean)});
      });
      (d.EXTERNAL || []).forEach(x => out.push({title:x.title, text:x.summary, words:[x.topic, x.source].join(" "), src:"External resource", boost:.8, links:[/^https?:/.test(x.url || "") ? {url:x.url, label:`Open on ${x.source || "the web"}`} : null, {page:"resources", view:"external", label:"External resources"}].filter(Boolean)}));
      (d.POLICIES || []).forEach(p => out.push({title:p.title, text:p.summary + ((p.points || []).length ? " " + p.points.join(". ") + "." : ""), words:"policy policies rules guidelines good practice", src:"Good practice", boost:1, links:[/^https?:/.test(p.link || "") ? {url:p.link, label:p.linkLabel || "Read the official document"} : null, {page:"resources", view:"policies", label:"Good practice guidelines"}].filter(Boolean)}));
      (d.PROMPTING || []).forEach(c => {
        out.push({title:`AI prompting: ${c.name}`, q:["I want to " + c.outcome], text:c.intro, words:"ai prompt prompting", src:"AI prompting", boost:.9, links:[{page:"resources", view:"prompting", label:"AI prompting"}]});
        (c.terms || []).forEach(([t, m, ex]) => out.push({title:t, q:["what is " + t], text:`${m} Try saying: "${ex}"`, words:"ai prompt " + c.outcome, src:"AI prompting term", boost:.72, links:[{page:"resources", view:"prompting", label:"AI prompting"}]}));
      });
      return out;
    }},
    {page:"journey", file:"student-journey/index.html", consts:["CONFIG","L","LMS_COURSES","COURSE_NAMES","PART_COURSES","SERIES","RESOURCES","FIND","HOW","PEOPLE","ROUTES","PART_ASSESSMENTS","GENS","PARTS_INFO","WEEKS","JOURNEY","BLOCKS","VIEWS"], build(d){
      const out = viewsOf(d, "journey", 1.1);
      if(Array.isArray(d.GENS)) SIDE = {gens:d.GENS, partsInfo:d.PARTS_INFO || {}, assess:d.PART_ASSESSMENTS || {}};
      // My learning journey: each week's focus and suggestions (Parts 1 and 2), and the Part 3 stages
      const JL = {page:"journey", view:"timeline", label:"My learning journey"};
      const J = d.JOURNEY || {};
      const res = keys => (keys || []).map(k => (d.RESOURCES || {})[k]).filter(Boolean).map(([label, url]) => /^https?:/.test(url || "") ? {url, label} : null).filter(Boolean).slice(0, 2);
      (d.WEEKS || []).forEach((w, i) => { const g = ((J[1] || {}).weeks || [])[i] || {};
        out.push({title:`Part 1, week ${w.n}: ${w.t}`, q:[`week ${w.n}`, `part 1 week ${w.n}`, `what's week ${w.n} about`, `what happens in week ${w.n}`, `what should I be working on in week ${w.n}`, w.t], text:`${w.d}${(g.do || []).length ? " You might: " + g.do.map(t => t.replace(/\.$/, "").replace(/^./, m => m.toLowerCase())).join("; ") + "." : ""}`, words:"week topic part 1 suggestions", src:"My learning journey", boost:1, links:[JL, ...res(g.find)]}); });
      ((J[2] || {}).weeks || []).forEach((g, i) => out.push({title:`Part 2, week ${i + 1}: ${g.t}`, q:[`part 2 week ${i + 1}`, `what's part 2 week ${i + 1} about`, g.t], text:`${g.d}${(g.do || []).length ? " You might: " + g.do.map(t => t.replace(/\.$/, "").replace(/^./, m => m.toLowerCase())).join("; ") + "." : ""}`, words:"week topic part 2 proposal suggestions", src:"My learning journey", boost:.98, links:[JL, ...res(g.find)]}));
      ((J[3] || {}).stages || []).forEach(g => out.push({title:`Part 3: ${g.t}`, q:[`part 3 ${g.t}`], text:`${g.d} You might: ${(g.do || []).map(t => t.replace(/\.$/, "").replace(/^./, m => m.toLowerCase())).join("; ")}.`, words:"part 3 project stage suggestions", src:"My learning journey", boost:.95, links:[JL, ...res(g.find)]}));
      [1,2,3].forEach(n => { const o = (J[n] || {}).ongoing; if(o) out.push({title:`Throughout Part ${n}`, q:[`what should I be doing in part ${n}`, `part ${n} ongoing`, `throughout part ${n}`], text:`Things worth doing all through Part ${n}: ${o.do.map(t => t.replace(/\.$/, "").replace(/^./, m => m.toLowerCase())).join("; ")}.`, words:"ongoing every week part " + n, src:"My learning journey", boost:1, links:[JL, ...res(o.find)]}); });
      (d.BLOCKS || []).forEach(b => out.push({title:b.name, q:[b.name], text:`Weeks ${b.weeks[0]} to ${b.weeks[1]} of Part 1. ${b.q}`, words:"block part 1", src:"Weeks", boost:.95, links:[JL]}));
      const link = (v, label) => !v || v === "#" ? null : String(v).startsWith("#") ? {page:"journey", view:v.slice(1), label} : /^https?:/.test(v) ? {url:v, label} : null;
      (d.FIND || []).forEach(c => (c.items || []).forEach(([t, where, to]) => out.push({title:t, text:`${t}: ${where}.`, words:c.cat + " where find", src:"Where can I find…", boost:1, links:[link(to, where), {page:"journey", view:"find", label:"Where can I find…"}].filter(Boolean)})));
      (d.HOW || []).forEach(h => out.push({title:h.t, q:["how do I " + h.t], text:[h.intro, h.use, h.approaches ? "Try: " + h.approaches.join(", ") + "." : "", h.tools ? "Tools: " + h.tools.join(", ") + "." : ""].join(" "), src:"How do I…", boost:.95, links:[{page:"journey", view:"how", label:"How do I…"}]}));
      (d.ROUTES || []).forEach(r => {
        const p = (d.PEOPLE || []).find(x => x.id === r.to);
        out.push({title:r.label, q:["who do I ask about " + r.label], text:r.why + (p ? ` Ask ${p.name} (${p.role}).` : ""), words:"who ask contact", src:"Who do I ask…", boost:1.1, links:[{page:"journey", view:"who", label:"Who do I ask…"}]});
      });
      (d.PEOPLE || []).forEach(p => out.push({title:`${p.name}, ${p.role}`, q:["who is " + p.name], text:`${p.name} is the ${p.role}. ${p.name.split(" ")[0]} helps with: ${(p.helps || []).join("; ").toLowerCase()}.`, words:"who contact people staff", src:"People", boost:1, links:[{page:"journey", view:"who", label:"Who do I ask…"}]}));
      return out;
    }},
    {page:"about", file:"about/index.html", consts:["SETTINGS","COURSES","PILLARS","PARTS","CYCLE","VIEWS"], build(d, src){
      const out = viewsOf(d, "about");
      if(d.CYCLE) out.push({title:"The Futures PlayLab cycle", q:["explore make test break reflect adapt", "the playlab cycle", "how does the playlab work"], text:`The Futures PlayLab works in a cycle: ${d.CYCLE.join(", ")}, and again. You try things, learn from what breaks, reflect and adapt.`, words:"cycle iterate method approach", src:"About", boost:1.1, links:[{page:"about", view:"overview", label:"Futures PlayLab"}]});
      out.push(...pageText(src, "about"));
      const S0 = d.SETTINGS || {};
      if(S0.email) out.push({title:"Email the Futures PlayLab team", q:["what is the playlab email", "email address", "contact the playlab", "how do I contact the team"], text:`Email the Futures PlayLab team at ${S0.email}.`, words:"email contact", src:"Contact", boost:1.15, links:[{url:"mailto:" + S0.email, label:"Email " + S0.email}, {page:"about", view:"visit", label:"Visit and contact"}]});
      (S0.people || []).forEach(pp => out.push({title:`${pp.name}, ${pp.role}`, q:["who is " + pp.name, "who is " + pp.name.replace(/^Dr\s+/, "").split(" ")[0]], text:`${pp.name} is ${/^(the|a|an)\b/i.test(pp.role) ? "" : "the "}${pp.role}.${pp.focus ? " Focus: " + pp.focus + "." : ""} ${(pp.bio || "").split(/(?<=\.)\s/)[0] || ""}`, words:"people team staff who", src:"People", boost:1, links:[{page:"about", view:"people", label:"People"}]}));
      Object.entries(d.COURSES || {}).forEach(([code, name]) => out.push({title:`${code}: ${name}`, q:[code, name], text:`${code} is ${name}, one of the courses in the Master of Technological Futures.`, words:"course paper", src:"Course", boost:1, links:[{page:"about", view:"programme", label:"The MTF programme"}]}));
      (d.PARTS || []).forEach(p => out.push({title:`Part ${p.n}: ${p.name}`, q:["part " + p.n, p.name], text:`${p.q || ""} ${p.purpose || ""} ${p.credits ? `(${p.credits} credits, ${p.weeks} weeks)` : ""}`, words:"programme part mtf", src:"The MTF programme", boost:1, links:[{page:"about", view:"programme", label:"The MTF programme"}]}));
      (d.PILLARS || []).forEach(p => out.push({title:`Pillar ${p.n}: ${p.name}`, q:[p.name], text:`${p.q} ${(p.scope || []).join(", ")}.`, words:"pillar", src:"Five pillars", boost:.95, links:[{page:"about", view:"pillars", label:"Five pillars"}]}));
      return out;
    }},
    {page:"play", file:"play/index.html", consts:["THEMES","TOOLS","VIEWS"], build(d){
      const out = viewsOf(d, "play");
      (d.THEMES || []).forEach(th => th.what && out.push({title:`${th.name}: tool category`, q:[th.name, th.name + " tools"], text:`${th.what} ${th.mtf || ""}`, words:"tool category play experiment " + th.id, src:"Play", boost:.95, links:[{page:"play", view:"start", label:"Tool categories"}, {page:"play", view:"playground", label:"Experiment with tools"}]}));
      (d.TOOLS || []).forEach(t => out.push({title:t.name, q:["what is " + t.name, "why use " + t.name], text:`${t.tagline} ${t.about}${t.try ? " Try this: " + t.try : ""}`, words:"tool playground experiment " + (t.theme || "") + " " + (t.why || "") + " " + (t.mtf || ""), src:"Play tool", boost:1, links:[{page:"play", view:"tool-" + t.id, label:t.name}]}));
      return out;
    }},
    {page:"whatson", file:"whats-on/index.html", consts:["SETTINGS","VIEWS"], build(d){
      const out = viewsOf(d, "whatson", 1.1), S0 = d.SETTINGS || {};
      if(S0.aexEvents) out.push({title:"academyEX events", q:["academyex events", "wider events"], text:"Events across academyEX, beyond the Futures PlayLab.", words:"events academyex", src:"What's On", boost:1, links:[{url:S0.aexEvents, label:"academyEX events"}, {page:"whatson", view:"aex", label:"academyEX events"}]});
      return out;
    }},
    {page:"community", file:"community/index.html", consts:["SETTINGS","SLACK_SETUP","ROOMS"], build(d){
      const out = [], S0 = d.SETTINGS || {}, F = S0.forms || {};
      (d.ROOMS || []).filter(r => r.desc).forEach(r => out.push({title:`Community: ${r.label}`, q:[r.label, r.sub || ""], text:`${r.desc}.`, words:"community " + (r.sub || ""), src:"Community", boost:1, links:[{page:"community", view:r.id, label:r.label}]}));
      if((d.SLACK_SETUP || []).length) out.push({title:"Setting up Slack", q:["how do I set up slack", "slack setup", "slack profile", "get started on slack"], text:"Getting started: " + d.SLACK_SETUP.map(x => x.title).join("; ") + ".", words:"slack setup profile", src:"Community", boost:1.1, links:[S0.slackJoin && /^https?:/.test(S0.slackJoin) ? {url:S0.slackJoin, label:"Open Slack"} : null, {page:"community", view:"commons", label:"The Commons"}].filter(Boolean)});
      const form = (k, title, q, text, room) => { if(F[k]) out.push({title, q, text, words:"community form share add", src:"Community", boost:1.1, links:[{url:F[k], label:title}, {page:"community", view:room, label:(d.ROOMS || []).find(r => r.id === room)?.label || "Community"}]}); };
      form("profile", "Add yourself to The Lounge", ["add my profile", "add myself to the lounge", "community profile"], "Fill in the profile form to appear in The Lounge, where people in the MTF find each other by expertise for collaboration and feedback.", "lounge");
      form("gallery", "Share your work in The Gallery", ["share my work", "add to the gallery", "submit work to the gallery"], "Share work and moments from your studies in The Gallery using the gallery form.", "gallery");
      form("shoutout", "Give someone a shout-out", ["shout out", "shout-out", "thank someone", "give a shoutout"], "Shout-outs celebrate someone in the community. Send one with the shout-out form.", "foyer");
      form("pin", "Add your pin to The Map Wall", ["add my pin", "map wall", "where I'm from"], "Add a pin to The Map Wall to show where you're from and where you call home.", "map");
      (S0.contacts || []).forEach(c => out.push({title:`Help with ${c.need.toLowerCase()}`, q:["who do I contact about " + c.need.toLowerCase(), "help with " + c.need.toLowerCase(), "who do I ask about " + c.need.toLowerCase()], text:`For ${c.need.toLowerCase()}, contact ${c.contact.replace(/^The /, "the ").replace(/^Your /, "your ")}. ${c.does}`, words:"who contact help support " + c.need, src:"Who to contact", boost:1.12, links:[{page:"community", view:"commons", label:"Who to contact"}]}));
      if(S0.padlet) out.push({title:"The MTF Padlet", q:["padlet", "mtf padlet", "gen padlet"], text:"The main Padlet for the Master of Technological Futures has a board for every Gen. It's linked at the top of The Lounge.", words:"padlet board gen introduce", src:"Community", boost:1.1, links:[{url:S0.padlet, label:"Open the MTF Padlet"}, {page:"community", view:"lounge", label:"The Lounge"}]});
      if(S0.galleryLimit) out.push({title:"How many pieces can I send to the Gallery?", q:["gallery limit", "how many gallery submissions", "how many pieces can I share"], text:`You can send up to ${S0.galleryLimit} pieces to The Gallery across the whole programme, so choose the work you're proudest of.`, words:"gallery limit submissions", src:"Community", boost:1.1, links:[{page:"community", view:"gallery", label:"The Gallery"}]});
      if(S0.frame && S0.frame.url) out.push({title:"The Portal: our FrameVR space", q:["framevr", "virtual space", "the portal", "vr space"], text:"Step into the Futures PlayLab's FrameVR space, a shared virtual room you can visit in your browser.", words:"vr virtual frame portal", src:"Community", boost:1.05, links:[{url:S0.frame.url, label:"Open FrameVR"}, {page:"community", view:"portal", label:"The Portal"}]});
      return out;
    }},
    {page:"academic", file:"academic-literacy/index.html", consts:["GLOSSARY","VERBS","STARTERS","PRACTICE_TASK","PLAN","DRAFT_CHECKS","VIEWS"], build(d){
      const out = viewsOf(d, "academic", 1.05);
      (d.VERBS || []).forEach(([w, m]) => out.push({title:`"${w}" in an assignment task`, q:[`what does ${w} mean`, `what does ${w} mean in an assignment`, `${w} instruction word`], text:`${w}: ${m}`, words:"instruction word task verb assignment", src:"Instruction words", boost:1.05, links:[{page:"academic", view:"decode", label:"Decode a task"}]}));
      (d.STARTERS || []).forEach(([g, , list]) => out.push({title:`Sentence starters: ${g}`, q:[`sentence starters for ${g}`, `how do I start ${g}`, `phrases for ${g}`], text:"For example: " + (list || []).slice(0, 4).map(x => `"${x[1]}"`).join(" "), words:"sentence starter phrase how to begin writing " + g, src:"Sentence starters", boost:1, links:[{page:"academic", view:"starters", label:"Sentence starters"}]}));
      if(d.PRACTICE_TASK) out.push({title:"The practice task", q:["practice task", "practice essay", "something to practise on"], text:`A practice essay with no marking and no deadline: ${d.PRACTICE_TASK.split(". ")[0]}.${(d.PLAN || []).length ? " A suggested plan: " + d.PLAN.filter(x => x[1]).map(x => `${x[0]} (about ${x[1]} words)`).join(", ") + "." : ""}`, words:"practice task essay plan", src:"Academic literacy", boost:1.05, links:[{page:"academic", view:"task", label:"Practice task"}]});
      if((d.DRAFT_CHECKS || []).length) out.push({title:"Check your draft", q:["check my draft", "draft checklist", "before I submit", "is my essay ready"], text:"Before you submit: " + d.DRAFT_CHECKS.slice(0, 5).map(t => t.replace(/^I have /, "").replace(/\.$/, "")).join("; ") + ". The full checklist and the Draft X-ray are on the Practice task page.", words:"draft checklist proofread submit", src:"Academic literacy", boost:1.05, links:[{page:"academic", view:"task", label:"Check your draft"}]});
      (d.GLOSSARY || []).forEach(([t, m]) => out.push({title:t, q:["what is " + t, "what does " + t + " mean"], text:m, words:"academic term glossary", src:"Glossary", boost:.85, links:[{page:"academic", view:"glossary", label:"Glossary of academic terms"}]}));
      return out;
    }},
    {page:"methods", file:"futures-methods/index.html", consts:["GLOSSARY","PICKER","VIEWS"], build(d){
      const out = viewsOf(d, "methods", 1.1);
      (d.PICKER || []).forEach(([q, id, why]) => { const v = (d.VIEWS || []).find(x => x.id === id); if(v) out.push({title:`I want to ${q.charAt(0).toLowerCase() + q.slice(1)}`, q:[q, "how do I " + q.toLowerCase()], text:`Try ${v.label}. ${why}`, words:"method tool futures design", src:"Futures and design methods", boost:1, links:[{page:"methods", view:id, label:v.label}]}); });
      (d.GLOSSARY || []).forEach(([t, m]) => out.push({title:t, q:["what is " + t, "what does " + t + " mean"], text:m, words:"futures design method term glossary", src:"Methods glossary", boost:.85, links:[{page:"methods", view:"glossary", label:"Futures and design methods glossary"}]}));
      return out;
    }},
    {page:"portfolio", file:"portfolios-presenting/index.html", consts:["GLOSSARY","PICKER","VIEWS"], build(d){
      const out = viewsOf(d, "portfolio", 1.1);
      (d.PICKER || []).forEach(([q, id, why]) => { const v = (d.VIEWS || []).find(x => x.id === id); if(v) out.push({title:`I want to ${q.charAt(0).toLowerCase() + q.slice(1)}`, q:[q, "how do I " + q.toLowerCase()], text:`Try ${v.label}. ${why}`, words:"portfolio presenting pitch reflection", src:"Portfolios and presenting", boost:1, links:[{page:"portfolio", view:id, label:v.label}]}); });
      (d.GLOSSARY || []).forEach(([t, m]) => out.push({title:t, q:["what is " + t, "what does " + t + " mean"], text:m, words:"portfolio presenting pitch reflection term glossary", src:"Portfolios glossary", boost:.85, links:[{page:"portfolio", view:"glossary", label:"Portfolios and presenting glossary"}]}));
      return out;
    }},
    {page:"home", file:"home/index.html", consts:["SETTINGS","SITEMAP"], build(d){
      const id = p => ({myjourney:"journey"})[p] || p, S0 = d.SETTINGS || {}, out = [];
      if(S0.meetingForm) out.push({title:"Book a meeting with Dylan", q:["book a meeting", "meet with the team", "book a time", "one on one", "meet with Dylan"], text:"Book a one-to-one with Dylan, the Futures PlayLab Facilitator, using the form on the Home page. Dylan will confirm, depending on availability.", words:"meeting appointment book dylan facilitator", src:"Home", boost:1.15, links:[{url:S0.meetingForm, label:"Meeting request form"}, {page:"home", label:"Book a meeting with Dylan"}]});
      return out.concat((d.SITEMAP || []).flatMap(g => (g.sections || []).map(sct => ({title:`${(PAGES[id(g.page)] || {name:g.page}).name}: ${sct.label}`, q:[sct.label], text:`${sct.label} is on the ${(PAGES[id(g.page)] || {name:g.page}).name} page.`, words:sct.words || "", src:"Site map", boost:.8, links:[{page:id(g.page), label:sct.label}]}))));
    }}
  ];
  function written(){
    const answers = (window.PATCH_ANSWERS || []).map(a => ({title:a.q[0], q:a.q, text:a.a, words:a.words || "", links:a.links || [], special:a.special, src:"Patch", boost:1.25}));
    const concepts = (window.PATCH_CONCEPTS || []).map(c => {
      const names = [c.term, ...(c.aka || [])];
      return {title:c.term, q:names.flatMap(n => [n, "what is " + n, "what are " + n, "what does " + n + " mean", "how do I do " + n, "explain " + n]), text:c.a, tryit:c.try || "", words:names.join(" "), links:c.links || [], src:"Concept", boost:1.2};
    });
    return [...answers, ...concepts];
  }
  async function loadKnowledge(){
    let cached = null;
    try{ const c = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); if(c && Date.now() - c.t < CACHE_HOURS * 36e5 && c.side){ cached = c.entries; SIDE = c.side; } }catch(e){}
    let fromPages = cached;
    if(!fromPages){
      const lists = await Promise.all(SOURCES.map(async sr => {
        try{
          const r = await fetch(ROOT + sr.file, {cache:"no-cache"});
          if(!r.ok) return [];
          const src = await r.text();
          return sr.build(evalConsts(src, sr.consts), src).map(e => ({...e, page:sr.page}));
        }catch(e){ return []; }
      }));
      fromPages = lists.flat().map(({title, q, text, words, links, src, boost}) => ({title, q, text, words, links, src, boost}));
      if(fromPages.length){ try{ localStorage.setItem(CACHE_KEY, JSON.stringify({t:Date.now(), entries:fromPages, side:SIDE})); }catch(e){} }
    }
    indexEntries([...written(), ...fromPages]);
  }
  function whenReady(){ if(!ready) ready = loadKnowledge(); return ready; }

  async function latestNews(){
    try{
      const r = await fetch(ROOT + "whats-on/data/news.json", {cache:"no-cache"});
      if(!r.ok) return [];
      const d = await r.json();
      return (d.stories || []).slice(0, 3);
    }catch(e){ return []; }
  }
  async function upcomingEvents(){
    try{
      const r = await fetch(ROOT + "whats-on/data/events.json", {cache:"no-cache"});
      if(!r.ok) return [];
      const d = await r.json(), now = new Date();
      return (d.events || []).filter(e => e && e.start && new Date(e.end || e.start) >= now).sort((a, b) => new Date(a.start) - new Date(b.start)).slice(0, 3);
    }catch(e){ return []; }
  }
  function fmtEvent(e){
    const o = {timeZone:"Pacific/Auckland"};
    const d = new Date(e.allDay ? e.start + "T12:00:00" : e.start);
    const day = d.toLocaleDateString("en-NZ", {...o, weekday:"short", day:"numeric", month:"short"});
    const time = e.allDay ? "all day" : d.toLocaleTimeString("en-NZ", {...o, hour:"numeric", minute:"2-digit"}).replace(" ", "").toLowerCase();
    return `${day}, ${time}`;
  }

  /* ---------- Links ---------- */
  function resolve(l){
    if(l.url) return {href:l.url, target:"_blank", label:l.label || "Open link", ext:true};
    const p = PAGES[l.page]; if(!p) return null;
    const title = l.label || p.name;
    if(l.page === PAGE && typeof window.go === "function"){
      let view = l.view;
      // A site-map link has no section name: find the section on this page by its label
      if(!view && l.label){ try{ const v = (typeof VIEWS !== "undefined" ? VIEWS : []).find(x => flat(x.label) === flat(l.label)); if(v) view = v.id; }catch(e){} }
      return {href:"#" + (view || ""), label:title, here:true, view:view || "", where:"On this page"};
    }
    const useSite = SET.links !== "pages" && p.site;
    const href = useSite ? p.site : ROOT + p.path + (l.view ? "#" + l.view : "");
    return {href, target:EMBEDDED ? "_blank" : "_self", label:title, hint:title === p.name ? "Opens the page" : `On the ${p.name} page`};
  }


  /* ============================================================
     GEN DATES: answers worked out from My Journey's dates for each Gen
     ============================================================ */
  let SIDE = {gens:[], partsInfo:{}};
  const TZ = "Pacific/Auckland";
  const dayNZ = (d = new Date()) => d.toLocaleDateString("en-CA", {timeZone:TZ});   // YYYY-MM-DD
  const parseD = s => { const [y, m, d] = String(s).split("-").map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
  function fmtD(s){
    const d = parseD(s), today = parseD(dayNZ());
    const diff = Math.round((d - today) / 864e5);
    const sameYear = d.getUTCFullYear() === today.getUTCFullYear();
    const label = d.toLocaleDateString("en-NZ", {timeZone:"UTC", weekday:"short", day:"numeric", month:"short", ...(sameYear ? {} : {year:"numeric"})});
    const rel = diff === 0 ? "today" : diff === 1 ? "tomorrow" : diff > 1 && diff < 14 ? `in ${diff} days` : diff >= 14 && diff < 60 ? `in ${Math.round(diff / 7)} weeks` : "";
    return {label, rel};
  }
  // My Journey has no dates (the LMS is the source of truth for dates), so
  // Patch answers by week (what kind of week it is). Assessments: an overview only, with the LMS for everything else.
  function savedJourney(k){ try{ const v = localStorage.getItem("mtf-sj-" + k); return v === null ? null : JSON.parse(v); }catch(e){ return null; } }
  const genById = id => SIDE.gens.find(g => g.id === id);
  function genFrom(q){
    const m = flat(q).match(/\b(?:gen|generation|cohort)\s*-?\s*(\d{1,3})\b/);
    return m ? {id:"gen" + m[1], name:"Gen" + m[1]} : null;
  }
  const DATE_WORDS = /\b(when|date|dates|due|deadline|deadlines|next|onsite|on-site|on site|in person|campus|session|sessions|class|classes|zoom|break|breaks|holiday|holidays|start|starts|starting|begin|begins|finish|finishes|end|ends|graduate|graduation|workshop|workshops|full day|full days|assessment|assessments|assignment|assignments|submit|submission|handbook|schedule|timetable|calendar|upcoming|coming up|whats next|what's next|key dates|this week|next week)\b/;
  const TIME_WORDS = /\b(when|date|dates|due|deadline|deadlines|next|upcoming|coming up|whats next|what's next|start|starts|starting|begin|begins|finish|finishes|end|ends|graduate|graduation|schedule|timetable|key dates|this week|next week|handbook|break|breaks|holiday|holidays|how long|how many weeks|which week|what week)\b/;
  const COURSE_WORDS = /\b(onsite|on-site|on site|in person|session|sessions|class|classes|full day|full days|due|deadline|deadlines|assessment|assessments|assignment|assignments|submit|break|breaks|holiday|holidays|part [123]|handbook|key dates|my gen|my cohort|finish|graduate|graduation|programme start|programme end)\b/;
  function dateTopic(f){
    if(/\bhandbook\b/.test(f)) return "handbook";
    if(/\bpart\s*([123])\b/.test(f) && /\b(start|starts|begin|begins|end|ends|finish|finishes)\b/.test(f)) return "part";
    if(/\b(finish|graduat\w*|programme end|end of the programme|end of my programme)\b/.test(f) || (/\bend\b/.test(f) && !/\bweekend\b/.test(f) && !/\bpart\b/.test(f))) return "finish";
    if(/\b(break|breaks|holiday|holidays)\b/.test(f)) return "break";
    if(/\b(due|deadline|deadlines|assessment|assessments|assignment|assignments|submit|submission)\b/.test(f)) return "due";
    if(/\bworkshops?\b/.test(f)) return "workshop";
    if(/\b(onsite|on-site|on site|in person|campus|full days?)\b/.test(f)) return "onsite";
    if(/\b(session|sessions|class|classes|zoom|weekly)\b/.test(f)) return "session";
    if(/\b(start|starts|starting|begin|begins|intake)\b/.test(f)) return "start";
    return "next";
  }
  const LMS_DATES = "The LMS has the dates and times, and they can change, so check it there.";
  // Returns {text, extra, links} or null
  function genAnswer(g, f){
    const parts = g.parts || [];
    const myPart = [1,2,3].includes(savedJourney("part")) && savedJourney("cohort") === g.id ? savedJourney("part") : null;
    const myWeek = myPart ? +savedJourney("week") || 1 : null;
    const part = n => parts.find(p => p.n === n);
    const pn = n => (SIDE.partsInfo[n] || {}).name || "";
    const links = [{page:"journey", view:"dates", label:"Programme at a glance"}, {page:"journey", view:"find", label:"Where can I find…"}];
    const ul = rows => rows.length ? `<ul class="px-events">${rows.map(([b, s]) => `<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join("")}</ul>` : "";
    const topic = dateTopic(f);
    const showPart = myPart || 1;
    const where = myPart ? `Part ${myPart}` : "Part 1";
    if(topic === "handbook"){
      return {text:`Here's the ${g.name} handbook. It has the programme rules. For dates, times, assessment briefs and due dates, check the LMS.`, links:[g.handbook ? {url:g.handbook, label:`${g.name} handbook`} : null, ...links].filter(Boolean)};
    }
    if(topic === "due"){
      const marks = (SIDE.assess || {})[showPart] || [];
      const lms = "Everything about your assessments is in the LMS, under each course: the briefs, marking criteria, due dates and submission.";
      if(!marks.length) return {text:`${lms} Your teaching team can help with any questions about an assessment.`, links};
      return {text:`Here are the assessments in ${where}, as an overview. ${lms}`, extra:ul(marks.map(a => [a.t, a.kind === "summative" ? "Summative" : "Formative"])), links};
    }
    if(topic === "onsite" || topic === "workshop"){
      const p = part(showPart);
      if(showPart === 3 || topic === "workshop") return {text:`Part 3 has workshops instead of weekly sessions. ${LMS_DATES}`, links};
      const days = (p && p.fullDays) || [];
      const label = ((p && p.dayLabel) || "Full day").toLowerCase();
      if(!days.length) return {text:LMS_DATES, links};
      const ahead = myWeek ? days.filter(w => w >= myWeek) : days;
      const text = myWeek
        ? (ahead.length ? `In ${g.name}'s Part ${showPart}, your next ${label} is in week ${ahead[0]}${ahead[0] === myWeek ? " (this week)" : ""}.` : `There are no more ${label}s in ${g.name}'s Part ${showPart}.`)
        : `In ${g.name}'s Part ${showPart}, the ${label}s are in weeks ${days.join(", ").replace(/, (\d+)$/, " and $1")}.`;
      return {text:`${text} ${LMS_DATES}`, links};
    }
    if(topic === "session"){
      const p = part(showPart);
      if(showPart === 3) return {text:`There are no weekly sessions in Part 3: you work with your supervisor and come together for workshops. ${LMS_DATES}`, links};
      return {text:`${(p && p.sessions) || "Weekly sessions"} run through Part ${showPart}. ${LMS_DATES}`, links};
    }
    if(topic === "break") return {text:`There's a study break between each part, and holiday weeks aren't counted as teaching weeks. ${LMS_DATES}`, links};
    if(topic === "part" || topic === "finish" || topic === "start"){
      return {text:`Part 1 runs for 20 weeks, Part 2 for 12, and Part 3 for about 20 weeks full time or 40 part time. For start and end dates, check the LMS: dates can change, and the LMS is always up to date.`, links};
    }
    // What's next: from the student's week, if they've chosen it in My Journey
    if(!myPart) return {text:`Choose your part in My Journey and I can tell you what's coming up, week by week. ${LMS_DATES}`, links:[{page:"journey", view:"home", label:"My Journey"}, ...links]};
    const p = part(myPart), rows = [];
    if(myPart !== 3 && p){
      for(let w = myWeek; w <= (myPart === 1 ? 20 : 12) && rows.length < 4; w++){
        if((p.fullDays || []).includes(w)) rows.push([((p.dayNotes || {})[w]) || p.dayLabel || "Full day", `Week ${w}`]);
      }
      if(rows.length < 4 && part(myPart + 1)) rows.push([`Study break, then Part ${myPart + 1}: ${pn(myPart + 1)}`, `After Part ${myPart}`]);
    } else rows.push(["Part 3 workshops", "The LMS has the dates"]);
    return {text:`Here's what's coming up for ${g.name} from ${myPart === 3 ? "Part 3" : savedJourney("week") ? `Part ${myPart}, week ${myWeek}` : `the start of Part ${myPart}`}. ${LMS_DATES}`, extra:ul(rows.slice(0, 4)), links:[...links, {page:"journey", view:"timeline", label:"My learning journey"}]};
  }


  /* ============================================================
     OUTFITS: seasonal, or chosen by the student
     ============================================================ */
  const OUTFIT_KEY = "patch-outfit";
  let poseIx = Math.floor(Math.random() * 4);
  function easterSunday(y){   // the Gregorian computus
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return Date.UTC(y, month - 1, day, 12);
  }
  function inSeason(o, today){
    const s = o.season || {}, [y, mo, d] = today.split("-").map(Number), t = Date.UTC(y, mo - 1, d, 12), md = today.slice(5);
    const near = (c, [before, after]) => t >= c + before * 864e5 && t <= c + after * 864e5;
    if(s.dates) return s.dates.some(([a, b]) => a <= b ? md >= a && md <= b : (md >= a || md <= b));
    if(s.easter) return near(easterSunday(y), s.easter);
    if(s.matariki) return (window.PATCH_MATARIKI || []).some(ds => { const [Y, M, D] = ds.split("-").map(Number); return near(Date.UTC(Y, M - 1, D, 12), s.matariki); });
    return false;
  }
  const outfitsOn = () => (SET.outfits || "on") !== "off";
  const wardrobeOn = () => (SET.outfits || "on") === "on";
  const OUTFITS = () => window.PATCH_OUTFITS || [];
  function seasonalOutfit(){ if(!outfitsOn()) return null; const t = dayNZ(); return OUTFITS().find(o => inSeason(o, t)) || null; }
  function chosenOutfit(){ if(!wardrobeOn()) return "auto"; try{ return localStorage.getItem(OUTFIT_KEY) || "auto"; }catch(e){ return "auto"; } }
  function currentOutfit(){
    if(!outfitsOn()) return null;
    const c = chosenOutfit();
    if(c === "everyday") return null;
    return (c !== "auto" && OUTFITS().find(o => o.id === c)) || seasonalOutfit();
  }
  function setOutfit(id){ try{ localStorage.setItem(OUTFIT_KEY, id); }catch(e){} window.dispatchEvent(new Event("patch-outfit")); }
  const outfitImg = (o, pose, head) => `${BASE}images/outfits/${o.folder}/${pose}${head ? "-head" : ""}.webp`;
  function wardrobeHTML(){
    const c = chosenOutfit(), s = seasonalOutfit();
    const opt = (id, label, sub, src) => `<button type="button" class="px-wopt" data-outfit="${id}" aria-pressed="${c === id}"><span class="px-wimg">${src ? `<img src="${esc(src)}" alt="" loading="lazy">` : ""}</span><b>${esc(label)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
    return `<div class="px-wgrid" role="group" aria-label="Patch's outfits">
      ${opt("auto", "Let Patch choose", s ? `Now: ${s.name}` : "Seasonal", s ? outfitImg(s, s.poses[0], true) : img("smile"))}
      ${opt("everyday", "Everyday", "", img("idle"))}
      ${OUTFITS().map(o => opt(o.id, o.name, "", outfitImg(o, o.poses[0], true))).join("")}</div>`;
  }

  /* ============================================================
     PATCH'S FACE
     ============================================================ */
  const FRAMES = ["idle","blink","half-blink","smile","look-left","look-right","head-tilt","nod","speak-open","speak-closed","speak-round","speak-wide"];
  const img = f => BASE + "images/" + f + ".webp";
  let preloaded = false;
  function preload(){ if(preloaded) return; preloaded = true; FRAMES.forEach(f => { const i = new Image(); i.src = img(f); }); }
  function Face(el, {full = false} = {}){
    let timer = null, mode = "idle", tok = 0, outfit = currentOutfit();
    const box = el.parentElement, baseAlt = el.alt;
    const cls = (c, on) => { if(box) box.classList.toggle(c, !!on); };
    // In an outfit Patch's face is part of the picture, so it changes pose and moves instead of blinking
    const set = f => {
      if(outfit){ el.src = outfitImg(outfit, outfit.poses[poseIx % outfit.poses.length], !full); el.classList.add("px-outfit"); if(full) el.alt = outfit.alt || baseAlt; }
      else { el.classList.remove("px-outfit"); el.src = img(f); if(full) el.alt = baseAlt; }
    };
    window.addEventListener("patch-outfit", () => idle());
    const later = (fn, ms) => { const t = tok; timer = setTimeout(() => { if(t === tok) fn(); }, ms); };
    const stop = () => { tok++; clearTimeout(timer); };
    function idle(){
      stop(); mode = "idle"; outfit = currentOutfit(); set("idle");
      cls("px-talk", false); cls("px-think", false); cls("px-bob", outfit && !REDUCED);
      if(REDUCED || outfit) return;
      const loop = () => later(() => {
        const r = Math.random();
        if(r < .72){ set("half-blink"); later(() => { set("blink"); later(() => { set("half-blink"); later(() => { set("idle"); loop(); }, 60); }, 110); }, 60); }
        else { set(r < .86 ? "look-left" : "look-right"); later(() => { set("idle"); loop(); }, 900); }
      }, 2200 + Math.random() * 3200);
      loop();
    }
    function think(){
      if(outfit){ stop(); cls("px-think", true); return; }
      stop(); mode = "think"; if(REDUCED){ set("look-right"); return; }
      let k = 0; const loop = () => { set(k++ % 2 ? "look-left" : "look-right"); later(loop, 380); }; loop();
    }
    function speak(ms, end = "smile"){
      if(outfit){
        stop(); cls("px-think", false); poseIx++; set();
        if(!REDUCED){ cls("px-talk", true); later(() => cls("px-talk", false), ms); }
        return;
      }
      stop(); mode = "speak";
      if(REDUCED){ set(end); later(idle, 1800); return; }
      const seq = ["speak-open","speak-round","speak-closed","speak-wide","speak-open","speak-closed"]; let k = 0;
      const t0 = Date.now();
      const loop = () => { if(Date.now() - t0 > ms){ set(end); later(idle, 1600); return; } set(seq[k++ % seq.length]); later(loop, 110); };
      loop();
    }
    function show(f, ms = 1600){
      if(outfit){ stop(); cls("px-think", f === "head-tilt" || /^look/.test(f)); if(ms) later(idle, ms); return; }
      stop(); set(f); if(ms) later(idle, ms);
    }
    return {idle, think, speak, show};
  }

  /* ============================================================
     CHAT
     ============================================================ */
  const shuffle = a => { a = a.slice(); for(let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  function createChat(root, face, {onNav} = {}){
    root.innerHTML = `<div class="px-log" role="log" aria-live="polite" aria-relevant="additions"></div>
      <form class="px-form" autocomplete="off"><label class="px-sr" for="px-q-${root.dataset.k}">Ask ${esc(SET.name || "Patch")} a question</label>
        <input id="px-q-${root.dataset.k}" class="px-input" type="text" placeholder="Ask a question…" maxlength="200">
        <button class="px-send" type="submit" aria-label="Send"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>`;
    const log = root.querySelector(".px-log"), form = root.querySelector(".px-form"), input = root.querySelector(".px-input");
    const scroll = () => { log.scrollTop = log.scrollHeight; };
    const bubble = (who, html) => { const d = document.createElement("div"); d.className = "px-msg px-" + who; d.innerHTML = html; log.appendChild(d); scroll(); return d; };
    const chips = (list, cls = "") => `<div class="px-chips ${cls}">${list.map(t => `<button type="button" class="px-chip" data-ask="${esc(t)}">${esc(t)}</button>`).join("")}</div>`;
    const linkHTML = links => {
      const seen = new Set();
      return links.map(resolve).filter(r => r && !seen.has(r.href + r.label) && seen.add(r.href + r.label)).map(r => r.here
        ? `<a class="px-link" href="${esc(r.href)}" data-here="${esc(r.view || "")}"><span>${esc(r.label)}</span><small>${esc(r.where)}</small><i aria-hidden="true">→</i></a>`
        : `<a class="px-link" href="${esc(r.href)}" target="${r.target}" rel="noopener"><span>${esc(r.label)}</span>${r.hint ? `<small>${esc(r.hint)}</small>` : r.ext ? `<small>Opens in a new tab</small>` : ""}<i aria-hidden="true">${r.ext ? "↗" : "→"}</i></a>`).join("");
    };
    async function type(el, text){
      if(REDUCED){ el.textContent = text; return; }
      const words = text.split(" "), step = Math.max(18, Math.min(45, 1400 / words.length));
      for(let i = 0; i < words.length; i++){ el.textContent = words.slice(0, i + 1).join(" "); if(i % 4 === 0) scroll(); await new Promise(r => setTimeout(r, step)); }
    }
    const wait = ms => new Promise(r => setTimeout(r, ms));
    // " | " in a reply is a pause: Patch stops, glances away, then carries on (deadpan).
    async function say(text, {links = [], extra = "", after = "", mood = "smile", tag = "", head = ""} = {}){
      const beats = String(text).split(/\s*\|\s*/).filter(Boolean);
      const b = bubble("bot", `${head ? `<p class="px-head-t">${esc(head)}</p>` : ""}<p class="px-text"></p>`);
      for(let i = 0; i < beats.length; i++){
        let el = b.querySelector(".px-text");
        if(i > 0){
          face && face.show("look-left", 0);
          await wait(REDUCED ? 500 : 950);
          el = document.createElement("p"); el.className = "px-text px-beat"; b.appendChild(el);
        }
        const last = i === beats.length - 1 && !tag;
        face && face.speak(Math.min(2200, 300 + beats[i].split(" ").length * 45), last ? mood : "idle");
        await type(el, beats[i]);
      }
      if(tag){
        face && face.show("nod", 0); await wait(REDUCED ? 400 : 800);
        const t = document.createElement("p"); t.className = "px-text px-tag"; b.appendChild(t);
        face && face.speak(900, "smile"); await type(t, tag);
      }
      if(extra) b.insertAdjacentHTML("beforeend", extra);
      if(links.length) b.insertAdjacentHTML("beforeend", `<div class="px-links">${linkHTML(links)}</div>`);
      if(after) b.insertAdjacentHTML("beforeend", after);
      scroll();
    }
    // Small talk: a phrase from PATCH_SMALLTALK in a short message.
    // "Hi, how do I reference?" is a question, so the greeting is dropped and Patch searches.
    const clean = t => " " + flat(t).replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ").trim() + " ";
    const FILLER = new Set(["patch","mate","today","lately","recently","doing","day","going","there","bro","friend","buddy","robot","again","bot"]);
    const used = {};
    function pick(s){
      const list = Array.isArray(s.a) ? s.a : [s.a];
      let left = (used[s.id || s.q[0]] || []).filter(i => i < list.length);
      if(left.length === 0) left = list.map((_, i) => i);
      const k = left[Math.floor(Math.random() * left.length)];
      used[s.id || s.q[0]] = left.filter(i => i !== k);
      return list[k];
    }
    function small(q){
      const f = clean(q);
      if(f.trim().split(" ").length > 9) return null;
      for(const s of window.PATCH_SMALLTALK || []){
        const ph = s.q.map(clean).find(x => f.includes(x));
        if(!ph) continue;
        const rest = f.replace(ph, " ");
        const leftover = tokens(rest).filter(t => t.length > 1 && !FILLER.has(t));
        if(["hello","thanks","bye"].includes(s.id) && leftover.length) return {search:rest.trim()};
        if(leftover.length > 1) return null;
        return s;
      }
      return null;
    }
    let userName = "", lastGroup = null, pokes = 0, userGen = "", pendingQ = "";
    const genChips = () => `<div class="px-chips">${SIDE.gens.map(g => `<button type="button" class="px-chip" data-gen="${esc(g.id)}">${esc(g.name)}</button>`).join("")}</div>`;
    // Course dates for a Gen. Returns true if it answered.
    async function gen(q){
      const f = flat(q);
      const named = genFrom(q);
      const dateish = DATE_WORDS.test(f);
      if(!named && !dateish) return false;
      await whenReady();
      if(!SIDE.gens.length) return false;
      if(named && !genById(named.id)){
        await say(`I don't have information for ${named.name}. I know ${SIDE.gens.map(g => g.name).join(", ")}. Which one are you in?`, {mood:"head-tilt", after:genChips()});
        pendingQ = q; return true;
      }
      if(named){
        userGen = named.id;
        const rest = tokens(q.replace(/\b(?:gen|generation|cohort)\s*-?\s*\d{1,3}\b/ig, " ")).filter(t => !/^(in|im|i|my|is|am|part|of)$/.test(t));
        if(!dateish && rest.length <= 2){
          await say(`Got it: ${named.name}. Ask me what's coming up or which weeks have full days. Dates, times and assessment details are in the LMS.`, {mood:"nod", after:chips(["What's next?", "When is my next full day?", "Which assessments are coming up?", "What should I be working on?"])});
          return true;
        }
      }
      const topic = dateTopic(f);
      const g0 = named ? named.id : (userGen || savedJourney("cohort") || "");
      const courseQ = named || COURSE_WORDS.test(f) || (g0 && /\b(my|our|we|next|whats next|what's next|coming up|upcoming)\b/.test(f));
      if(!courseQ || !TIME_WORDS.test(f)) return false;   // "Where do I find my assessment briefs?" isn't a date question
      if(topic === "workshop" && !named && !/part\s*3/.test(f)) return false;   // probably a Futures PlayLab workshop
      if(!g0){ pendingQ = q; await say("Which Gen are you in? Then I can show you the week-by-week overview from My Journey.", {mood:"head-tilt", after:genChips()}); return true; }
      const r = genAnswer(genById(g0), f);
      if(!r) return false;
      face && face.think(); await wait(REDUCED ? 0 : 350);
      await say(r.text, {extra:r.extra || "", links:r.links || [], mood:"smile"});
      return true;
    }
    const usedP = {};
    function pickFrom(list, key, dflt){
      list = list && list.length ? list : dflt;
      let left = (usedP[key] || []).filter(i => i < list.length); if(!left.length) left = list.map((_, i) => i);
      const k = left[Math.floor(Math.random() * left.length)]; usedP[key] = left.filter(i => i !== k); return list[k];
    }
    function timeGreeting(){
      const T = (window.PATCH_PERSONALITY || {}).timeGreetings; if(!T) return "";
      const now = new Date(), o = {timeZone:"Pacific/Auckland"};
      const h = +now.toLocaleString("en-NZ", {...o, hour:"numeric", hourCycle:"h23"});
      const day = now.toLocaleString("en-NZ", {...o, weekday:"short"});
      if(/Sat|Sun/.test(day) && T.weekend && Math.random() < .5) return pickFrom(T.weekend, "t-we");
      const k = h < 5 || h >= 22 ? "late" : h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
      return T[k] ? pickFrom(T[k], "t-" + k) : "";
    }
    async function chat(st){
      lastGroup = st;
      const P = window.PATCH_PERSONALITY || {};
      if(st.special === "here"){
        const pg = PAGES[PAGE] || {name:"this"};
        let views = []; try{ views = typeof VIEWS !== "undefined" ? VIEWS.filter(v => v.label && v.id) : []; }catch(e){}
        await say(pick(st).replace(/\{page\}/g, pg.name), {links:views.slice(0, 8).map(v => ({page:PAGE, view:v.id, label:v.label})), mood:"nod"});
        return;
      }
      let text = pick(st);
      if(st.id === "hello"){ const t = Math.random() < .5 ? timeGreeting() : ""; if(t) text = t; }
      if(userName) text = text.replace(/^(Hey there|Hey|Hi|Hello|Merry Christmas|Happy New Year|Happy Easter|Happy Halloween|Good morning|Morning|Good afternoon|Afternoon|Evening|Glad that helped|Doing well|Pretty good|Happy Matariki)([!,])/, `$1, ${userName}!`).replace(new RegExp(`, ${userName}!!`), `, ${userName}!`);
      const tag = st.joke && Math.random() < .35 ? pickFrom(P.jokeTags, "jokeTags", []) : "";
      const sug = st.suggest ? chips(shuffle(window.PATCH_SUGGESTIONS || []).slice(0, 3)) : "";
      await say(text, {mood:st.mood || "smile", after:sug, tag});
    }
    async function answer(e, alts){
      let extra = "";
      if(e.special === "events"){
        const ev = await upcomingEvents();
        extra = ev.length ? `<ul class="px-events">${ev.map(x => `<li><b>${esc(x.title)}</b><span>${esc(fmtEvent(x))}</span></li>`).join("")}</ul>` : "";
      }
      if(e.special === "news"){
        const st = await latestNews();
        extra = st.length ? `<ul class="px-events">${st.map(x => `<li><a href="${esc(x.link)}" target="_blank" rel="noopener"><b>${esc(x.title)}</b></a><span>${esc(x.source || "")}</span></li>`).join("")}</ul>` : "";
      }
      const also = alts.length ? `<div class="px-also"><span>You might also mean</span>${chips(alts.map(a => a.e.title), "px-alt")}</div>` : "";
      if(e.tryit) extra += `<p class="px-try"><b>Try it:</b> ${esc(e.tryit)}</p>`;
      const head = ["Patch", "FAQ", "Who do I ask…", "Contact", "People"].includes(e.src) ? "" : e.title;
      await say(e.text, {links:e.links || [], extra, after:also, head});
    }
    // "Wear your Halloween outfit", "change your outfit", "take it off"
    async function outfitCommand(q){
      if(!wardrobeOn()) return false;
      const f = " " + flat(q).replace(/[^a-z0-9' ]/g, " ").replace(/\s+/g, " ") + " ";
      const verb = /\b(wear|wearing|put on|dress|dressed|change|switch|try on|get into|outfit|outfits|costume|costumes|wardrobe|dress up|take (it|that|this|the \w+) off|take off)\b/.test(f);
      if(!verb) return false;
      if(/\b(take (it|that|this) off|take off|everyday|normal|no outfit|no costume|regular)\b/.test(f)){
        setOutfit("everyday"); await say("Back to my everyday look. The tape stays on, though.", {mood:"nod"}); return true;
      }
      if(/\b(let you choose|you choose|seasonal|season|auto|surprise me)\b/.test(f)){
        setOutfit("auto"); const s = seasonalOutfit();
        await say(s ? `Seasonal it is: I'll wear my ${s.name} outfit.` : "Seasonal it is. Nothing's in season right now, so I'll wear my everyday look until the next one.", {mood:"smile"}); return true;
      }
      const o = OUTFITS().find(x => [x.name, x.id, ...(x.words || [])].some(w => f.includes(" " + flat(w) + " ")));
      if(o){ setOutfit(o.id); await say(pickFrom(o.lines, "lines-" + o.id, [`${o.name} outfit on!`]), {mood:"smile"}); return true; }
      const cur = currentOutfit();
      await say(cur ? `I'm wearing my ${cur.name} outfit. Want me to change?` : "I'm in my everyday look. Want me to dress up?", {mood:"smile", extra:wardrobeHTML()});
      return true;
    }
    async function chooseOutfit(id){
      setOutfit(id);
      const o = OUTFITS().find(x => x.id === id), s = seasonalOutfit();
      if(o) await say(pickFrom(o.lines, "lines-" + o.id, [`${o.name} outfit on!`]), {mood:"smile"});
      else if(id === "everyday") await say("Back to my everyday look. The tape stays on, though.", {mood:"nod"});
      else await say(s ? `I'll dress for the season: ${s.name} it is.` : "I'll dress for the season. Nothing's in season right now, so it's my everyday look for now.", {mood:"smile"});
    }
    function lookupTerm(q){
      const m = flat(q).replace(/[?!.]+$/, "").match(/^(?:what(?:'s| is| are| does)|whats|define|definition of|meaning of|explain|tell me about)\s+(?:a |an |the )?(.{2,60}?)(?:\s+mean)?$/);
      return m ? m[1] : "";
    }
    async function ask(q){
      q = q.trim(); if(!q) return;
      bubble("me", `<p>${esc(q)}</p>`);
      input.value = "";
      const P = window.PATCH_PERSONALITY || {};
      // "My name is Sam" / "Call me Sam": remembered on this page only, never saved
      const nm = q.match(/\b(?:my name is|my name's|call me|i'm called|i am called|name's)\s+([A-Za-zÀ-ÿĀ-ž][A-Za-zÀ-ÿĀ-ž'-]{1,20})/i);
      if(nm){ userName = nm[1].charAt(0).toUpperCase() + nm[1].slice(1); await say(pickFrom(P.nameReplies, "nameReplies", ["Nice to meet you, {name}!"]).replace(/\{name\}/g, userName), {mood:"smile"}); return; }
      // "Another one", "one more", "again": more from the last small-talk group
      if(lastGroup && /^(another( one)?|one more|again|more|go on|tell me another( one)?|another joke)[.!?]*$/i.test(flat(q).trim())){ await chat(lastGroup); return; }
      if(await outfitCommand(q)) return;
      const st = small(q);
      if(st && st.search){ q = st.search; }
      else if(st){ await chat(st); return; }
      if(await gen(q)) return;
      face && face.think();
      const typing = bubble("bot px-typing", `<span></span><span></span><span></span>`);
      await Promise.all([whenReady(), new Promise(r => setTimeout(r, REDUCED ? 0 : 450))]);
      typing.remove();
      const res = search(q, 4);
      const best = res[0];
      // Short questions must match every word to count as a sure answer ("quantum computing" shouldn't land on "computing")
      const nq = new Set(tokens(q)).size;
      if(best && best.sc >= 4 && best.cov >= (nq <= 3 ? .99 : .5)){
        const seenT = new Set([flat(best.e.title)]);
        const alts = res.slice(1).filter(r => r.sc >= Math.max(3, best.sc * .55) && !seenT.has(flat(r.e.title).replace(/^[^:]+: /, "")) && !seenT.has(flat(r.e.title)) && seenT.add(flat(r.e.title))).slice(0, 2);
        await answer(best.e, alts);
      } else if(best && best.sc >= 2){
        face && face.show("head-tilt", 0);
        const wm = lookupTerm(q);
        await say(pickFrom((window.PATCH_PERSONALITY || {}).unsure, "unsure", ["I'm not completely sure, but one of these might help:"]), {links:wm ? [{url:"https://scholar.google.com/scholar?q=" + encodeURIComponent(wm), label:`Or look up "${wm}" on Google Scholar`}] : [], mood:"head-tilt", extra:chips(res.filter(r => r.sc >= 2).slice(0, 3).map(r => r.e.title), "px-alt")});
      } else {
        const fb = SET.fallback || {}, P = window.PATCH_PERSONALITY || {};
        const opener = (P.notFound || []).length ? pickFrom(P.notFound, "notFound") + " " : "";
        // "What is X?": offer to look X up, so the student isn't left with nothing
        const wm = lookupTerm(q), m = wm ? [0, wm] : null;
        const look = m ? [{url:"https://scholar.google.com/scholar?q=" + encodeURIComponent(m[1]), label:`Look up "${m[1]}" on Google Scholar`}] : [];
        await say(opener + (m ? `"${m[1]}" isn't on the Futures PlayLab website, and I can only find what's on it. You could look it up elsewhere. For help with the Futures PlayLab, ask the team. For your course or assessments, check the LMS or ask your teaching team. Who do I ask… lists who helps with what.` : (fb.text || "I couldn't find an answer to that.").replace(/^I couldn't find an answer to that one\.\s*/, "")), {links:[...look, ...(fb.links || [])], mood:"head-tilt"});
      }
    }
    // Clicking a suggestion asks it; picking an alternative shows that exact answer
    root.addEventListener("click", async ev => {
      const ob = ev.target.closest("[data-outfit]");
      if(ob && root.contains(ob)){ await chooseOutfit(ob.dataset.outfit); return; }
      const gc = ev.target.closest("[data-gen]");
      if(gc){
        userGen = gc.dataset.gen; const g = genById(userGen);
        bubble("me", `<p>${esc(g ? g.name : userGen)}</p>`);
        const q0 = pendingQ; pendingQ = "";
        if(q0 && !genFrom(q0)){ const r = genAnswer(g, flat(q0)); if(r){ await say(r.text, {extra:r.extra || "", links:r.links || [], mood:"smile"}); return; } }
        await say(`Got it: ${g.name}. Ask me what's coming up or which weeks have full days. Dates, times and assessment details are in the LMS.`, {mood:"nod", after:chips(["What's next?", "When is my next full day?", "Which assessments are coming up?", "What should I be working on?"])});
        return;
      }
      const c = ev.target.closest("[data-ask]");
      if(c){
        if(c.closest(".px-alt")){ await whenReady(); const e = ENTRIES.find(x => x.title === c.dataset.ask); if(e){ bubble("me", `<p>${esc(e.title)}</p>`); await answer(e, []); return; } }
        ask(c.dataset.ask); return;
      }
      const here = ev.target.closest("[data-here]");
      if(here){ ev.preventDefault(); window.go(here.dataset.here); onNav && onNav(); }
    });
    form.addEventListener("submit", ev => { ev.preventDefault(); ask(input.value); });
    return {
      greet(){
        const own = ((window.PATCH_PAGE_SUGGESTIONS || {})[PAGE] || []).slice(0, 2);
        const rest = (window.PATCH_SUGGESTIONS || []).filter(s => !own.includes(s));
        const o = currentOutfit();
        const g0 = SET.greeting || "Hi! What can I help you find?";
        const greet = o && o.greeting ? `${o.greeting} ${g0.replace(/^(Kia ora|Hi|Hello),?\s*I'm [^!.]+[!.]\s*/i, "")}` : g0;
        say(greet, {after:chips(own.length ? [...own, ...rest.slice(0, 4 - own.length)] : rest)});
      },
      chooseOutfit: id => chooseOutfit(id),
      async poke(){
        const P = window.PATCH_PERSONALITY || {};
        pokes++;
        if(pokes > 5 && P.pokeLimit){ pokes = 0; face && face.show("head-tilt", 1800); await say(P.pokeLimit, {mood:"head-tilt"}); return; }
        await say(pickFrom(P.pokes, "pokes", ["Hey!"]), {mood:"nod"});
      },
      ask, focus(){ input.focus({preventScroll:true}); }
    };
  }

  /* ============================================================
     WIDGET
     ============================================================ */
  function mountWidget(){
    const wrap = document.createElement("div");
    wrap.className = "px-widget";
    wrap.innerHTML = `
      <button class="px-launch" type="button" aria-expanded="false" aria-controls="px-panel"><span class="px-ava"><img src="${img("idle")}" alt=""></span><span class="px-launch-txt">Ask ${esc(SET.name || "Patch")}</span></button>
      <section class="px-panel" id="px-panel" role="dialog" aria-label="Ask ${esc(SET.name || "Patch")}" hidden>
        <header class="px-head"><button type="button" class="px-ava big px-poke" aria-label="Poke ${esc(SET.name || "Patch")}"><img alt="" data-face></button><div><b>${esc(SET.name || "Patch")}</b><small>${esc(SET.tagline || "")}</small></div>
          ${wardrobeOn() ? `<button class="px-close px-ward" type="button" aria-label="Change ${esc(SET.name || "Patch")}'s outfit" aria-expanded="false" title="Change outfit"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 7a2 2 0 1 1 2-2c0 1-2 1.5-2 3"/><path d="M12 8 3 15a1.5 1.5 0 0 0 1 2.7h16a1.5 1.5 0 0 0 1-2.7z"/></svg></button>` : ""}
          <button class="px-close" type="button" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
        <div class="px-wardrobe" hidden><p>Patch's outfits</p><div data-wlist></div></div>
        <div class="px-chat" data-k="w"></div>
        <p class="px-foot">${esc(DISCLAIMER)} Nothing you type is saved.</p>
      </section>`;
    document.body.appendChild(wrap);
    const launch = wrap.querySelector(".px-launch"), panel = wrap.querySelector(".px-panel");
    const smallFace = Face(launch.querySelector("img")), face = Face(panel.querySelector("[data-face]"));
    smallFace.idle();
    let chat = null;
    const open = o => {
      panel.hidden = !o; launch.setAttribute("aria-expanded", String(o)); wrap.classList.toggle("open", o);
      if(o){
        preload(); whenReady();
        if(!chat){ chat = createChat(panel.querySelector(".px-chat"), face, {onNav:() => { if(matchMedia("(max-width:600px)").matches) open(false); }}); face.idle(); chat.greet(); }
        setTimeout(() => chat.focus(), 50);
      } else launch.focus({preventScroll:true});
    };
    launch.addEventListener("click", () => open(panel.hidden));
    launch.addEventListener("mouseenter", () => { preload(); whenReady(); }, {once:true});
    wrap.querySelector(".px-close:not(.px-ward)").addEventListener("click", () => open(false));
    const ward = wrap.querySelector(".px-ward"), wpanel = wrap.querySelector(".px-wardrobe");
    if(ward){
      const wopen = o => { wpanel.hidden = !o; ward.setAttribute("aria-expanded", String(o)); if(o){ wpanel.querySelector("[data-wlist]").innerHTML = wardrobeHTML(); const b = wpanel.querySelector('[aria-pressed="true"]') || wpanel.querySelector("button"); b && b.focus(); } };
      ward.addEventListener("click", () => wopen(wpanel.hidden));
      wpanel.addEventListener("click", async e => { const b = e.target.closest("[data-outfit]"); if(!b) return; wopen(false); ward.focus(); chat && chat.chooseOutfit(b.dataset.outfit); });
      document.addEventListener("keydown", e => { if(e.key === "Escape" && !wpanel.hidden){ e.stopImmediatePropagation(); wopen(false); ward.focus(); } }, true);
    }
    wrap.querySelector(".px-poke").addEventListener("click", () => chat && chat.poke());
    // A little "Need a hand?" bubble next to the button, once per visit
    const P = window.PATCH_PERSONALITY || {};
    if(P.teaserDelay && (P.teasers || []).length){
      let seen = false; try{ seen = sessionStorage.getItem("patch-teased") === "1"; }catch(e){}
      if(!seen) setTimeout(() => {
        if(!panel.hidden) return;
        try{ sessionStorage.setItem("patch-teased", "1"); }catch(e){}
        const t = document.createElement("button"); t.type = "button"; t.className = "px-teaser";
        t.textContent = P.teasers[Math.floor(Math.random() * P.teasers.length)];
        wrap.appendChild(t); smallFace.show("smile", 2500);
        requestAnimationFrame(() => t.classList.add("show"));
        const gone = () => { t.classList.remove("show"); setTimeout(() => t.remove(), 300); };
        t.addEventListener("click", () => { gone(); open(true); });
        launch.addEventListener("click", gone, {once:true});
        setTimeout(gone, 7000);
      }, P.teaserDelay * 1000);
    }
    document.addEventListener("keydown", e => { if(e.key === "Escape" && !panel.hidden) open(false); });
  }

  /* ============================================================
     ASK PATCH PAGE
     ============================================================ */
  function mountPage(){
    const root = document.getElementById("patchPage"); if(!root) return;
    root.innerHTML = `
      <section class="pp-hero">
        <button type="button" class="pp-char px-poke" aria-label="Poke ${esc(SET.name || "Patch")}"><img alt="${esc(SET.name || "Patch")}, a friendly robot with a screen for a face" data-face></button>
        <div class="pp-intro"><h1>Ask ${esc(SET.name || "Patch")}</h1><p>${esc(SET.greeting || "")}</p>
          ${wardrobeOn() ? `<details class="pp-ward"><summary>Change ${esc(SET.name || "Patch")}'s outfit</summary><div data-wlist></div></details>` : ""}
          <p class="pp-note">${esc(DISCLAIMER)} It matches your question to what's written on the site (the FAQs, guides, tools, glossaries, What's On and My Journey) and points you to the right page. Nothing you type is saved or sent anywhere. If it can't help, ask the Futures PlayLab team or see Who do I ask… in My Journey.</p></div>
      </section>
      <section class="pp-main"><div class="pp-chat px-chat" data-k="p"></div>
        <aside class="pp-topics"><h2>Popular questions</h2>${(window.PATCH_TOPICS || []).map(t => `<details class="pp-topic t-${esc(t.tone || "blue")}"><summary>${esc(t.title)}</summary><div class="px-chips">${t.questions.map(q => `<button type="button" class="px-chip" data-ask="${esc(q)}">${esc(q)}</button>`).join("")}</div></details>`).join("")}</aside>
      </section>`;
    const face = Face(root.querySelector("[data-face]"), {full:true});
    preload(); face.idle(); whenReady();
    const chat = createChat(root.querySelector(".pp-chat"), face);
    chat.greet();
    root.querySelector(".px-poke").addEventListener("click", () => chat.poke());
    const pw = root.querySelector(".pp-ward");
    if(pw){
      pw.addEventListener("toggle", () => { if(pw.open) pw.querySelector("[data-wlist]").innerHTML = wardrobeHTML(); });
      pw.addEventListener("click", e => { const b = e.target.closest("[data-outfit]"); if(!b) return; chat.chooseOutfit(b.dataset.outfit); pw.querySelector("[data-wlist]").innerHTML = wardrobeHTML(); });
    }
    root.querySelector(".pp-topics").addEventListener("click", e => { const b = e.target.closest("[data-ask]"); if(b){ chat.ask(b.dataset.ask); if(matchMedia("(max-width:900px)").matches) root.querySelector(".pp-chat").scrollIntoView({behavior:REDUCED ? "auto" : "smooth", block:"start"}); } });
    const first = root.querySelector(".pp-topic"); if(first) first.open = true;
  }

  /* ============================================================
     STYLES
     ============================================================ */
  function injectCSS(){
    const css = `
.px-widget{--px-ink:#000;--px-blue:#2A62C9;--px-soft:#DCE6FA;--px-paper:#F3F3F3;--px-line:#E3E3E3;font-family:"Figtree",system-ui,-apple-system,"Segoe UI",sans-serif;position:fixed;right:18px;bottom:18px;z-index:900;color:#000}
.px-launch{display:flex;align-items:center;gap:10px;border:0;cursor:pointer;background:#000;color:#fff;border-radius:999px;padding:6px 18px 6px 6px;font:inherit;font-weight:700;font-size:15px;box-shadow:0 14px 30px -12px rgba(0,0,0,.45);transition:transform .15s ease}
.px-launch:hover{transform:translateY(-2px)}
.px-launch:focus-visible{outline:3px solid #4C85ED;outline-offset:3px}
.px-ava{width:52px;height:52px;border-radius:50%;background:#F0F0A8;overflow:hidden;display:block;flex:none;position:relative}
.px-ava img{position:absolute;width:175%;left:-37.5%;top:-6%;max-width:none}
.px-ava.big{width:58px;height:58px;background:#fff}
button.px-ava{border:0;padding:0;cursor:pointer}
.px-ava img.px-outfit{width:100%;height:100%;left:0;top:0;object-fit:cover}
.px-bob img{animation:pxbob 3.2s ease-in-out infinite}
.px-talk img{animation:pxtalk .34s ease-in-out infinite}
.px-think img{transform:rotate(-7deg);transition:transform .3s ease}
@keyframes pxbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-2px)}}
@keyframes pxtalk{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-3px) rotate(-1.5deg)}}
.px-ward{margin-left:auto}
.px-ward + .px-close{margin-left:6px}
.px-wardrobe{position:absolute;top:82px;left:10px;right:10px;z-index:3;background:#fff;border-radius:18px;padding:12px;box-shadow:0 20px 50px -16px rgba(0,0,0,.45),0 0 0 1px rgba(0,0,0,.06);max-height:calc(100% - 100px);overflow:auto}
.px-wardrobe > p{margin:2px 4px 10px;font-weight:800;font-size:14px}
.px-wgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:8px}
.px-wopt{border:1.5px solid #E3E3E3;background:#fff;border-radius:14px;padding:8px 6px;cursor:pointer;font:inherit;display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;color:#000}
.px-wopt:hover{border-color:#4C85ED}
.px-wopt:focus-visible{outline:3px solid #4C85ED;outline-offset:2px}
.px-wopt[aria-pressed="true"]{border-color:#2A62C9;background:#DCE6FA}
.px-wimg{width:56px;height:56px;border-radius:50%;background:#F0F0A8;overflow:hidden;position:relative;display:block}
.px-wimg img{width:100%;height:100%;object-fit:cover;display:block}
.px-wopt[data-outfit="everyday"] .px-wimg img,.px-wopt[data-outfit="auto"] .px-wimg img[src*="/smile"]{position:absolute;width:175%;height:auto;left:-37.5%;top:-6%}
.px-wopt b{font-size:12.5px;line-height:1.2}
.px-wopt small{font-size:11px;color:#6B6B6B}
.px-bot .px-wgrid{margin-top:10px}
button.px-ava:focus-visible,.pp-char:focus-visible{outline:3px solid #fff;outline-offset:2px}
.px-beat{margin-top:6px!important}
.px-try{margin:8px 0 0!important;background:#F0F0A8;border-radius:10px;padding:8px 11px;font-size:13.5px}
.px-head-t{font-weight:800;font-size:13px;margin:0 0 3px!important;color:#2A62C9}
.px-tag{margin-top:6px!important;color:#6B6B6B;font-style:italic}
.px-teaser{position:absolute;right:4px;bottom:74px;white-space:nowrap;border:0;cursor:pointer;background:#fff;color:#000;font:inherit;font-weight:700;font-size:14px;padding:9px 14px;border-radius:16px 16px 4px 16px;box-shadow:0 10px 28px -10px rgba(0,0,0,.35),0 0 0 1px rgba(0,0,0,.06);opacity:0;transform:translateY(6px);transition:opacity .25s ease,transform .25s ease}
.px-teaser.show{opacity:1;transform:none}
.px-widget.open .px-teaser{display:none}
.px-widget.open .px-launch-txt{display:none}
.px-widget.open .px-launch{padding:6px}
.px-panel{position:absolute;right:0;bottom:76px;width:390px;max-width:calc(100vw - 36px);height:min(620px,calc(100vh - 110px));background:#fff;border-radius:22px;box-shadow:0 30px 70px -24px rgba(0,0,0,.5),0 0 0 1px rgba(0,0,0,.06);display:flex;flex-direction:column;overflow:hidden}
.px-panel[hidden]{display:none}
.px-head{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--px-blue);color:#fff}
.px-head b{display:block;font-size:17px;font-family:"Bricolage Grotesque","Figtree",sans-serif}
.px-head small{opacity:.85;font-size:12.5px}
.px-close{margin-left:auto;border:0;background:rgba(255,255,255,.16);color:#fff;width:36px;height:36px;border-radius:50%;cursor:pointer;display:grid;place-items:center}
.px-close svg{width:18px;height:18px}
.px-close:focus-visible{outline:3px solid #fff;outline-offset:2px}
.px-chat{flex:1;display:flex;flex-direction:column;min-height:0}
.px-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:#F7F7F7}
.px-msg{max-width:92%;border-radius:16px;padding:10px 13px;font-size:14.5px;line-height:1.5}
.px-msg p{margin:0}
.px-bot{background:#fff;align-self:flex-start;border-bottom-left-radius:6px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 0 0 1px #EBEBEB}
.px-me{background:#000;color:#fff;align-self:flex-end;border-bottom-right-radius:6px}
.px-typing{display:flex;gap:4px;padding:13px 14px}
.px-typing span{width:7px;height:7px;border-radius:50%;background:#B5B5B5;animation:pxdot 1s infinite}
.px-typing span:nth-child(2){animation-delay:.15s}.px-typing span:nth-child(3){animation-delay:.3s}
@keyframes pxdot{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}
.px-links{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.px-link{display:grid;grid-template-columns:1fr auto;grid-template-rows:auto auto;column-gap:10px;align-items:center;text-decoration:none;color:#2A62C9;background:#DCE6FA;border-radius:12px;padding:8px 12px;font-weight:700;font-size:14px;line-height:1.3}
.px-link:hover{background:#C9D8F7}
.px-link:focus-visible{outline:3px solid #4C85ED;outline-offset:2px}
.px-link small{grid-column:1;font-weight:500;font-size:12px;color:#1D4F99}
.px-link i{grid-column:2;grid-row:1 / span 2;font-style:normal;font-size:16px}
.px-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.px-chip{border:1.5px solid #E3E3E3;background:#fff;color:#4A4A4A;border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;font-weight:600;cursor:pointer;text-align:left}
.px-chip:hover{border-color:#4C85ED;color:#2A62C9}
.px-chip:focus-visible{outline:3px solid #4C85ED;outline-offset:2px}
.px-also{margin-top:10px;padding-top:8px;border-top:1px solid #EFEFEF}
.px-also > span{font-size:12px;font-weight:700;color:#6B6B6B}
.px-also .px-chips{margin-top:6px}
.px-events{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.px-events li{background:#F3F3F3;border-radius:10px;padding:8px 10px;font-size:13.5px}
.px-events b{display:block}
.px-events span{color:#6B6B6B;font-size:12.5px;display:block}
.px-events a{color:#000;text-decoration:none}
.px-events a:hover b{text-decoration:underline}
.px-form{display:flex;gap:8px;padding:10px;border-top:1px solid #EEE;background:#fff}
.px-input{flex:1;min-width:0;border:1.5px solid #E3E3E3;border-radius:999px;padding:10px 14px;font:inherit;font-size:15px;color:#000;background:#fff}
.px-input:focus{outline:none;border-color:#4C85ED;box-shadow:0 0 0 3px #DCE6FA}
.px-send{border:0;background:#2A62C9;color:#fff;width:42px;height:42px;border-radius:50%;cursor:pointer;display:grid;place-items:center;flex:none}
.px-send:hover{background:#1F4FA8}
.px-send svg{width:20px;height:20px}
.px-send:focus-visible{outline:3px solid #4C85ED;outline-offset:2px}
.px-foot{margin:0;padding:6px 14px 10px;font-size:11.5px;color:#6B6B6B;background:#fff;line-height:1.35}
.px-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);clip-path:inset(50%);white-space:nowrap}
@media (max-width:600px){
  .px-widget{right:12px;bottom:12px}
  .px-launch-txt{display:none}.px-launch{padding:5px}
  .px-panel{position:fixed;inset:0;width:auto;max-width:none;height:auto;border-radius:0}
  .px-widget.open .px-launch{display:none}
}
@media (prefers-reduced-motion:reduce){.px-launch{transition:none}.px-typing span{animation:none}.px-bob img,.px-talk img{animation:none}.px-think img{transition:none}}
/* Ask Patch page */
#patchPage{display:flex;flex-direction:column;gap:18px}
.pp-hero{background:#000;color:#fff;border-radius:28px;padding:clamp(20px,3vw,36px);display:grid;grid-template-columns:minmax(160px,260px) 1fr;gap:clamp(18px,3vw,40px);align-items:center}
.pp-char{background:#F0F0A8;border-radius:24px;aspect-ratio:1;display:grid;place-items:center;overflow:hidden;border:0;padding:0;cursor:pointer;width:100%}
.pp-char img{width:100%;height:100%;object-fit:contain;display:block}
.pp-char img.px-outfit{padding:7%}
.pp-ward{margin-top:14px}
.pp-ward summary{cursor:pointer;display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:14px;color:#000;background:#F0F0A8;border-radius:999px;padding:8px 16px;list-style:none}
.pp-ward summary::-webkit-details-marker{display:none}
.pp-ward summary:focus-visible{outline:3px solid #fff;outline-offset:2px}
.pp-ward[open] .px-wgrid{margin-top:12px;background:#fff;border-radius:18px;padding:12px;max-width:640px}
.pp-intro h1{font-family:"Bricolage Grotesque","Figtree",sans-serif;font-size:clamp(34px,4vw,60px);font-weight:800;letter-spacing:-.03em;line-height:1;margin:0}
.pp-intro p{color:rgba(255,255,255,.85);font-size:clamp(15.5px,1.1vw,18px);margin:14px 0 0;max-width:60ch}
.pp-intro .pp-note{font-size:13.5px;color:rgba(255,255,255,.6)}
.pp-main{display:grid;grid-template-columns:minmax(0,1.4fr) minmax(0,1fr);gap:18px;align-items:start}
.pp-chat{background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 1px 0 rgba(0,0,0,.04),0 8px 24px -12px rgba(42,98,201,.18);height:min(640px,calc(100vh - 60px));position:sticky;top:18px}
.pp-chat .px-log{padding:18px}
.pp-chat .px-msg{font-size:15.5px;max-width:86%}
.pp-topics{background:#fff;border-radius:20px;padding:20px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 8px 24px -12px rgba(42,98,201,.18)}
.pp-topics h2{font-family:"Bricolage Grotesque","Figtree",sans-serif;font-size:19px;margin:0 0 12px}
.pp-topic{border-radius:14px;margin-top:8px;padding:2px 14px 12px}
.pp-topic summary{cursor:pointer;font-weight:700;font-size:15px;padding:10px 0 2px;list-style:none;display:flex;justify-content:space-between}
.pp-topic summary::after{content:"+";font-size:18px;line-height:1}
.pp-topic[open] summary::after{content:"–"}
.pp-topic summary::-webkit-details-marker{display:none}
.pp-topic .px-chip{background:rgba(255,255,255,.85);border-color:transparent;color:#000}
@media (max-width:900px){.pp-main{grid-template-columns:1fr}.pp-chat{position:static;height:560px}.pp-hero{grid-template-columns:1fr;text-align:left}.pp-char{max-width:200px}}
`;
    const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  }

  // For testing in the browser console: PatchSearch("how do I reference")
  window.PatchSearch = async q => { await whenReady(); return search(q, 5).map(r => [Math.round(r.sc * 10) / 10, Math.round(r.cov * 100) + "%", r.e.title, r.e.src]); };
})();
