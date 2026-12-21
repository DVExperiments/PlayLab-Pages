/* ============================================================
   PATCH: SETTINGS AND ANSWERS
   Everything you're likely to change about Patch is in this file.
   Patch also reads the FAQs, guides, tools, glossary terms, course
   information and site map straight from the other PlayLab pages, so
   those stay up to date by themselves. Use this file for anything
   those pages don't already say.
   See patch/HOW-TO-UPDATE.md.
   ============================================================ */

window.PATCH_SETTINGS = {
  name: "Patch",
  tagline: "Finds things on the Futures PlayLab website",
  greeting: "Hi, I'm Patch! I can help you find things on the Futures PlayLab website: guides, tools, FAQs, what's on, and the week-by-week overview in My Journey. I'm not a generative AI chatbot, and I can't see the LMS or your student information, so for dates, course content and assessments I'll point you to the LMS.",
  // Shown under the chat on every page and on the Ask Patch page. Keep it
  // accurate: Patch only matches questions to what's written on this site.
  disclaimer: "This assistant helps you find information available on the Futures PlayLab website. It is not a generative AI chatbot and does not have access to the LMS or your personal student information.",
  // Where links go:
  //  "site":  the page on the Google Site (stays inside the site, but opens
  //           the top of the page; Patch says which section to choose)
  //  "pages": the page itself, opened straight to the right section (opens
  //           outside the Google Site, in a new tab)
  links: "site",
  // Where students go when Patch can't help
  fallback: {
    text: "I couldn't find an answer to that one. I can only find what's on the Futures PlayLab website. For questions about the Futures PlayLab, its tools or resources, ask the team using the form below or email FuturesPlayLab@academyEX.com. For your course, assessments or grades, check the LMS or ask your teaching team. Who do I ask… lists who helps with what, including wellbeing, IT and admin.",
    links: [
      {label: "Ask the Futures PlayLab team", url: "https://docs.google.com/forms/d/e/1FAIpQLSfxuPsCw3OmJP6ZdyE_b3Qc7igKQGMFu15fjNTFvwb2Mu1iWA/viewform"},
      {label: "Who do I ask…", page: "journey", view: "who"}
    ]
  },
  // Show the widget on these pages (the page names in PAGES below). Leave
  // the list empty to show it on every page that loads Patch.
  showOn: [],
  // Outfits: "on" (Patch dresses for the season, and students can change it),
  // "season" (seasonal only, no wardrobe button) or "off" (always everyday Patch)
  outfits: "on"
};

/* The PlayLab pages. site: the page's address on the Google Site (leave ""
   if it doesn't have one yet; Patch then links to the page itself).
   path: the page's folder in this repository. */
window.PATCH_PAGES = {
  home:      {name: "Home",              site: "https://sites.google.com/academyex.com/futures-playlab/home",       path: "home/"},
  play:      {name: "Play",              site: "https://sites.google.com/academyex.com/futures-playlab/play",       path: "play/"},
  resources: {name: "Resources",         site: "https://sites.google.com/academyex.com/futures-playlab/resources_1", path: "resources/"},
  whatson:   {name: "What's On",         site: "https://sites.google.com/academyex.com/futures-playlab/whats-on_1",  path: "whats-on/"},
  community: {name: "Community",         site: "https://sites.google.com/academyex.com/futures-playlab/community",  path: "community/"},
  journey:   {name: "My Journey",        site: "https://sites.google.com/academyex.com/futures-playlab/my-journey", path: "student-journey/"},
  about:     {name: "About",             site: "https://sites.google.com/academyex.com/futures-playlab/about",      path: "about/"},
  academic:  {name: "Academic literacy", site: "",                                                                  path: "academic-literacy/"},
  methods:   {name: "Futures and design methods", site: "",                                                          path: "futures-methods/"},
  portfolio: {name: "Portfolios and presenting", site: "",                                                           path: "portfolios-presenting/"},
  ask:       {name: "Ask Patch",         site: "",                                                                  path: "ask-patch/"}
};

/* Suggested questions: shown as buttons when Patch opens. */
window.PATCH_SUGGESTIONS = [
  "What's on this week?",
  "How do I ask for an extension?",
  "How do I reference in APA?",
  "Where do I find my assessment briefs?",
  "Can I use AI in my study?",
  "What is the Studio Card?"
];

/* Topics for the Ask Patch page: each opens a few popular questions. */
window.PATCH_TOPICS = [
  {title: "My programme", tone: "butter", questions: ["What's next for my Gen?", "When is my next full day?", "Which assessments are coming up?", "Where do I find dates and times?", "How do I ask for an extension?", "What's in week 10?"]},
  {title: "Getting help", tone: "mint", questions: ["Who do I ask about my course?", "I need support or wellbeing help", "I can't log in", "What can Patch help with?", "Can Patch see the LMS?"]},
  {title: "Academic writing", tone: "lilac", questions: ["How do I reference in APA?", "How do I decode an assignment task?", "How do I find peer-reviewed articles?", "How do I write a good introduction?"]},
  {title: "AI", tone: "peach", questions: ["Can I use AI in my study?", "How do I write a better AI prompt?", "What is a SWOT analysis?", "How do I disclose AI use?"]},
  {title: "Futures PlayLab", tone: "sky", questions: ["What is the Futures PlayLab?", "What tools can I try?", "What is the Studio Card?", "How do I book a meeting with the team?"]},
  {title: "Making things", tone: "blue", questions: ["How do I make a video?", "How do I build a portfolio?", "Where can I learn design thinking?", "How do I map a system?"]}
];

/* Words that mean the same thing to students. Patch treats every word in a
   group as the first one. Add a group when students use a word Patch doesn't know. */
window.PATCH_SYNONYMS = [
  ["reference", "referencing", "references", "citation", "citations", "cite", "citing", "apa", "bibliography"],
  ["extension", "extensions", "extend", "late", "overdue", "more time"],
  ["assessment", "assessments", "assignment", "assignments", "essay", "submission", "submit"],
  ["ithelp", "it help", "it support", "it department", "helpdesk", "help desk", "tech support", "technical support"],
  ["parttime", "part time", "part-time", "full time", "full-time", "fulltime", "study mode"],
  ["ai", "genai", "chatgpt", "claude", "copilot", "gemini", "artificial intelligence", "generative"],
  ["prompt", "prompts", "prompting"],
  ["event", "events", "workshop", "workshops", "drop-in", "dropin", "calendar", "whats on", "what's on", "happening"],
  ["onsite", "on-site", "campus", "in person", "venue"],
  ["wellbeing", "wellness", "stress", "stressed", "anxious", "struggling", "counselling", "support"],
  ["login", "log in", "password", "sign in", "access"],
  ["lms", "canvas", "moodle", "learning platform"],
  ["portfolio", "portfolios", "google sites"],
  ["video", "videos", "film", "filming", "editing"],
  ["contact", "email", "talk to", "speak to", "who do i ask", "who to ask"],
  ["meeting", "book", "booking", "appointment", "one on one"],
  ["tool", "tools", "software", "app", "apps"],
  ["slack", "chat channel"],
  ["glossary", "meaning", "define", "definition", "what does"],
  ["dates", "date", "deadline", "deadlines", "due", "key dates", "timetable", "schedule"]
];

/* Answers written for Patch. Each answer:
     q:     ways a student might ask it (the more, the better)
     a:     the answer, kept short
     links: where to go next. Use page + view for a PlayLab page and its
            section (the views are the # names in each page's address,
            e.g. resources#faqs), or url for any other web link.
     words: optional extra words to match on */
window.PATCH_ANSWERS = [
  {q: ["What is the Futures PlayLab?", "what is playlab", "what is this site"],
   a: "The Futures PlayLab is the Master of Technological Futures space for hands-on experimentation, creative practice and critical engagement with emerging technologies. It sits alongside your courses: your course content and assessments stay in the LMS, and the Futures PlayLab adds tools, skills, support and community. You don't need to be a technical expert to use it.",
   links: [{page: "about", view: "overview", label: "About the Futures PlayLab"}, {page: "home", label: "Start exploring"}]},

  {q: ["Where is the Futures PlayLab?", "where are you", "address", "how do I get there", "visit the playlab", "location", "contact the playlab"],
   a: "The Futures PlayLab doesn't have its own physical space. It's a learning and support resource for the Master of Technological Futures, and this website is where you'll find it. To get in touch, email FuturesPlayLab@academyEX.com, message us in Slack, or book a one-to-one with Dylan, the Futures PlayLab Facilitator, on the Home page.",
   links: [{page: "about", view: "contact", label: "Contact"}, {page: "home", label: "Book a meeting with Dylan"}]},

  {q: ["What's on this week?", "what's happening", "upcoming events", "next workshop", "what events are coming up", "futures playlab calendar", "drop-in"],
   a: "Futures PlayLab sessions and announcements are shared in the Futures PlayLab Slack. Your course dates, sessions and full days are in the LMS. For talks and events across academyEX, see academyEX events on the What's On page.",
   links: [{page: "whatson", view: "aex", label: "academyEX events"}, {page: "community", view: "commons", label: "Futures PlayLab Slack"}]},

  {q: ["How do I book a meeting with the team?", "book a meeting", "make an appointment", "one on one help with the playlab team", "meet with Dylan", "book a meeting with Dylan"],
   a: "You can book a one-to-one with Dylan, the Futures PlayLab Facilitator, on the Home page. Choose a date and time in the form, and Dylan will confirm, depending on availability.",
   links: [{page: "home", label: "Book a meeting with Dylan"}]},

  {q: ["What is the tech news?", "tech news", "news brief", "latest technology news", "what's in the news", "technology news this week"],
   a: "Here are the latest tech stories. The What's On page collects more each week from sources like WIRED and MIT Technology Review.",
   special: "news",
   links: [{page: "whatson", view: "news", label: "Tech news"}]},

  {q: ["How do I ask for an extension?", "I need more time for my assignment", "can I get an extension"],
   a: "Extensions are part of your course's assessment process, so the LMS has the details. If you need one, contact Richard Roa as early as you can.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["Who do I ask about my course?", "academic question", "question about course content", "who is the programme lead"],
   a: "For questions about your course content and learning, start with your teaching team, in Slack or in your course channel. For questions about the programme as a whole, ask the Programme Lead, Claudio Aguayo.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["I need support or wellbeing help", "I'm struggling", "student support", "wellbeing services", "I'm stressed"],
   a: "Dylan Verdonkschot, the Futures PlayLab Facilitator, can help with support while you study and point you to wellbeing services: email FuturesPlayLab@academyEX.com. If you're in immediate danger, call 111. For free support any time, call or text 1737 to talk to a trained counsellor.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["What can Patch help with?", "what can you do", "how do you work", "how does Patch work", "what do you know", "what can I ask you", "are you an LLM", "are you a large language model", "are you generative AI", "are you chatgpt", "is this AI", "where do your answers come from"],
   a: "I help you find information on the Futures PlayLab website. I match your question to what's already written on the site, such as the FAQs, guides, tools, glossary, What's On and the week-by-week overview in My Journey, then point you to the right page. I'm not a generative AI chatbot or a large language model (LLM): I don't write new answers or know anything beyond this site, and I can make mistakes matching your question, so check the page I link to. I can't see the LMS or your personal student information. Nothing you type is saved or sent anywhere.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}, {url: "https://docs.google.com/forms/d/e/1FAIpQLSfxuPsCw3OmJP6ZdyE_b3Qc7igKQGMFu15fjNTFvwb2Mu1iWA/viewform", label: "Ask the Futures PlayLab team"}]},

  {q: ["Can Patch see the LMS?", "are you connected to the LMS", "can you see my grades", "what are my grades", "my marks", "my results", "did my assessment submit", "check my submission", "has my assignment been submitted", "my feedback", "my enrolment", "my fees", "my timetable", "my attendance", "do you know who I am", "can you see my details", "my student record"],
   a: "I'm not connected to the LMS, and I can't see your personal student information, such as your enrolment, submissions, grades or feedback. I only know what's on the Futures PlayLab website. Check the LMS for your courses, submissions and grades. For questions about an assessment, ask your teaching team. For enrolment, fees or anything else, Who do I ask… shows who can help.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}, {page: "journey", view: "find", label: "Where can I find…"}]},

  {q: ["academyEX privacy policy", "academyEX policies", "terms and conditions", "where are the academyEX policies", "privacy policy", "code of conduct", "tikanga"],
   a: "academyEX's official policies (the code of conduct (Tikanga), the AI Guidelines, the privacy policy, and the terms and conditions) are linked at the bottom of every page of the Futures PlayLab. For practical guidance on using AI, giving credit, copyright and accessibility, see Good practice guidelines on the Resources page.",
   links: [{url: "https://academyex-cms-assets.s3.ap-southeast-2.amazonaws.com/academyex-tikanga-(code-of-conduct)-(v3.1).pdf", label: "academyEX code of conduct (Tikanga)"}, {url: "https://academyex.com/privacy-policy", label: "academyEX privacy policy"}, {page: "resources", view: "policies", label: "Good practice guidelines"}]},

  {q: ["How do I get back to the home page?", "go home", "home page", "site map", "where is everything", "list of pages"],
   a: "Use the Home button at the top of the menu on any page (on a phone, it's the house icon next to Menu). The Site map, linked at the bottom of every page, lists every page and what's on it.",
   links: [{page: "home", label: "Home"}]},

  {q: ["I can't log in", "login problems", "IT help", "how do I contact IT", "technical problem", "forgot password"],
   a: "For log-in or technical problems, contact academyEX IT support. If you're not sure how to reach them, email FuturesPlayLab@academyEX.com and we'll point you to the right place.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["Where do I find my assessment briefs?", "assessment due dates", "where do I submit", "course outlines"],
   a: "Assessment briefs, due dates and submission are in the LMS, under each course. The LMS is the only place for assessment details. The Futures PlayLab only gives an overview of which assessments are in each part.",
   links: [{page: "journey", view: "find", label: "Where can I find…"}, {page: "journey", view: "dates", label: "Programme at a glance"}]},

  {q: ["What is Te Ara Kōtihi?", "te ara kotihi", "the tohu", "what is the koru", "niho taniwha", "kotihi", "academyex values framework"],
   a: "Te Ara Kōtihi is academyEX's values-based teaching and learning framework. Its tohu has three parts: the Koru (students at the centre), Niho taniwha (the people, structures and processes that support you) and Kōtihi (the summit shape that holds it all together as a pathway to success).",
   links: [{page: "about", view: "values", label: "Our values"}]},

  {q: ["What are the MTF values?", "our values", "rangatiratanga manaaki ako pono"],
   a: "The MTF has four values: Self-determination (Rangatiratanga), Care (Manaaki), Reciprocal teaching and learning (Ako), and Transparency and integrity (Pono).",
   links: [{page: "about", view: "values", label: "Our values"}]},

  {q: ["Do I need to know how to code?", "do I need to be technical", "I'm not technical", "I can't code", "you don't need to code"],
   a: "No. You don't need to code. You need curiosity and the ambition to experiment. The Futures PlayLab pairs tools with facilitation, support and a community to learn with.",
   links: [{page: "about", view: "overview", label: "Futures PlayLab"}, {page: "play", view: "playground", label: "Experiment with tools"}]},

  {q: ["How do I write a research question?", "research question help", "narrow my topic", "my question is too broad", "PICO or SPIDER"],
   a: "Narrow your area to a topic in a setting, then to one focused question. Use PICO to measure or compare an effect, or SPIDER to understand experiences. Check it's specific, open, neutral and feasible. The Research questions section has a step-by-step builder.",
   links: [{page: "academic", view: "questions", label: "Research questions"}]},

  {q: ["Where can I find New Zealand research?", "New Zealand theses", "NZ research", "local sources", "Aotearoa sources", "government reports"],
   a: "Try NZ Research on DigitalNZ for New Zealand theses and papers, MAI Journal for Indigenous scholarship, Stats NZ for data, and site:govt.nz in Google for government reports.",
   links: [{page: "academic", view: "sources", label: "Finding sources"}, {url: "https://digitalnz.org/nzresearch", label: "NZ Research on DigitalNZ"}]},

  {q: ["How do I get a paywalled article for free?", "paywall", "full text", "can't access an article", "article behind a paywall"],
   a: "Look for a [PDF] link or \"All versions\" in Google Scholar, install the free Unpaywall extension, search the title in CORE, email the author, or check your public library. If you've only read the abstract, don't cite the findings in detail.",
   links: [{page: "academic", view: "sources", label: "Finding sources"}, {url: "https://unpaywall.org/products/extension", label: "Unpaywall"}]},

  {q: ["How do I write a literature review?", "lit review help", "synthesise sources", "synthesis matrix", "summary or synthesis", "organise my sources by theme"],
   a: "Synthesise, don't summarise: organise your review around themes, not one source after another. A synthesis matrix (sources down the side, themes across the top) shows where sources agree, disagree and leave gaps. Move from broad issues to the research closest to your topic, and end with the gaps.",
   links: [{page: "academic", view: "litreview", label: "Literature reviews"}]},

  {q: ["How do I use Zotero?", "zotero", "reference manager", "manage my references", "build my reference list"],
   a: "Zotero is free. Install the desktop app and the Zotero Connector for your browser, save sources with one click, keep a collection for each project, then cite in APA 7 from Word or Google Docs. Check each saved reference for errors.",
   links: [{page: "academic", view: "sources", label: "Finding sources"}, {url: "https://www.zotero.org/download/", label: "Download Zotero"}]},

  {q: ["How do I submit my assignment?", "where do I submit", "submit my assessment", "hand in my assignment", "upload my assignment"],
   a: "Submit your assessments in the LMS, under each course. The brief, due date and submission link are all there. If you need more time, ask for an extension before the due date.",
   links: [{page: "journey", view: "find", label: "Where can I find…"}, {page: "journey", view: "dates", label: "Programme at a glance"}, {page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["Can you help with my assessment?", "can the playlab help with my assignment", "check my assignment", "what are the marking criteria", "will my assignment pass", "explain my assessment brief", "what does my brief mean"],
   a: "The Futures PlayLab can help you build the skills and try the tools and methods you'll use, but it doesn't set, interpret or mark assessments. Briefs and marking criteria are in the LMS, and questions about an assessment go to your teaching team.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}, {page: "journey", view: "find", label: "Where can I find…"}]},

  {q: ["Can I study part time?", "full time or part time", "study mode", "how long is part 3"],
   a: "Parts 1 and 2 have the same structure for every student. Part 3, your work-based research project, can be full time (about 20 weeks) or part time (about 40 weeks). The LMS has your Part 3 dates.",
   links: [{page: "journey", view: "dates", label: "Programme at a glance"}, {page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["What happens in Part 3?", "part 3", "work-based research project", "what is part 3"],
   a: "Part 3 is your work-based research project. There are no weekly sessions: you work on your project with your supervisor and come together for workshops. It can be full time or part time.",
   links: [{page: "about", view: "programme", label: "The MTF programme"}, {page: "journey", view: "dates", label: "Programme at a glance"}]},

  {q: ["Key dates for my Gen", "where are my key dates", "dates for my gen", "Where do I find dates and times?", "session times", "timetable", "when is my next class"],
   a: "Dates and times are in the LMS: sessions, full days, workshops, breaks and assessment due dates. They can change, so the LMS is always the place to check. My Journey gives you an overview of each week, with no dates: what the week covers and whether it has a full day.",
   links: [{page: "journey", view: "dates", label: "Programme at a glance"}, {page: "journey", view: "timeline", label: "My learning journey"}]},

  {q: ["Am I on track?", "what should I have done by now", "what should I be working on", "milestone checklist", "am I behind", "what should I do next"],
   a: "Everyone moves at their own pace, so there's no single right place to be. My learning journey in My Journey has suggestions for each week, and things worth doing all through each part, with links to where you can find help. If you're unsure or worried about where you're at, talk to your teaching team: they can help.",
   links: [{page: "journey", view: "timeline", label: "My learning journey"}, {page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["What are the three parts of the MTF?", "how is the programme structured", "MTF programme structure", "parts of the masters"],
   a: "The Master of Technological Futures has three parts. The About page explains each part, the courses and the five pillars.",
   links: [{page: "about", view: "programme", label: "The MTF programme"}, {page: "about", view: "journey", label: "Learner journey"}]},

  {q: ["What are the five pillars?", "pillars of the programme"],
   a: "The MTF is built around five pillars, each with its own big question.",
   links: [{page: "about", view: "pillars", label: "Five pillars"}]},

  {q: ["Can I use AI in my study?", "is AI allowed", "am I allowed to use chatgpt", "AI rules", "AI guidelines"],
   a: "Yes. At academyEX you can use generative AI, as long as you use it responsibly (check every fact and source), ethically (keep private, client and community data out of AI tools) and disclose it.",
   links: [{page: "resources", view: "policies", label: "AI guidelines"}, {page: "academic", view: "back", label: "Using GenAI in your study"}]},

  {q: ["How do I disclose AI use?", "acknowledge AI", "AI disclosure statement"],
   a: "Say which tool you used and what you used it for, such as brainstorming, checking grammar or summarising. Check the AI guidelines for how to acknowledge it in your assessments.",
   links: [{page: "resources", view: "policies", label: "AI guidelines"}]},

  {q: ["How do I write a better AI prompt?", "prompting tips", "AI prompting", "get better results from AI"],
   a: "Start with the six building blocks: role, context, task, audience, constraints and output format. Then add precise words for the result you want. The AI prompting section has 114 terms and a prompt builder.",
   links: [{page: "resources", view: "prompting", label: "AI prompting"}]},

  {q: ["How do I reference in APA?", "APA 7", "in-text citation", "reference list"],
   a: "Use the author's surname and the year: (Noy & Zhang, 2023) in brackets, or Noy and Zhang (2023) in the sentence. For three or more authors, write the first surname and \"et al.\". The Anatomy of writing section shows a full reference list entry.",
   links: [{page: "academic", view: "anatomy", label: "Citing your sources in APA 7"}]},

  {q: ["How do I decode an assignment task?", "understand my assignment", "what is the task asking", "instruction words"],
   a: "Ask three questions of every task: what, who, where and when; what are the instructions; and what sources should I use. Decode a task lets you practise with highlighters.",
   links: [{page: "academic", view: "decode", label: "Decode a task"}]},

  {q: ["How do I find peer-reviewed articles?", "find academic sources", "google scholar", "search for research"],
   a: "Turn the task's keywords into a search, add related terms with OR, and search Google Scholar, CORE or DOAJ. Search smarter builds the search for you.",
   links: [{page: "academic", view: "search", label: "Search smarter"}, {page: "academic", view: "sources", label: "Finding sources"}]},

  {q: ["How do I write a good introduction?", "structure an essay", "body paragraph", "write a conclusion", "academic writing help"],
   a: "An introduction usually has five parts: overall topic, key terms, relevance, main aim and outline. Anatomy of writing takes an example apart sentence by sentence, and the Sentence starters help you begin.",
   links: [{page: "academic", view: "anatomy", label: "Anatomy of writing"}, {page: "academic", view: "starters", label: "Sentence starters"}]},

  {q: ["I'm new to study", "it's been a while since I studied", "back to study", "academic literacy"],
   a: "Start with Academic literacy. Five short steps take you from what master's-level writing expects to a practice task, with activities along the way.",
   links: [{page: "academic", view: "start", label: "Academic literacy"}]},

  {q: ["What is the Studio Card?", "reflect on a tool", "studio card"],
   a: "The Studio Card is a short reflection you fill in after trying a tool: what you did, what you noticed and what you'd do next. It can go straight into your Digital Portfolio.",
   links: [{page: "play", view: "studio", label: "Studio Card"}]},

  {q: ["What tools can I try?", "playground", "experiment with tools", "experiments to try", "interactive tools"],
   a: "On the Play page you can experiment with tools right in the page, from systems maps to an ant colony. They're grouped into four categories (Think in systems, Read the signals, Imagine futures, Make and remix), and each tool explains what it is, why it's there and how it can support your MTF studies. Find tools and software for your own projects in Resources too.",
   links: [{page: "play", view: "playground", label: "Experiment with tools"}, {page: "resources", view: "tools", label: "Tools and software"}]},

  {q: ["How do I make a video?", "video editing", "make a film"],
   a: "Resources has video guides and a Tool Finder with free and paid video software.",
   links: [{page: "resources", view: "guides", label: "Guides and tutorials"}, {page: "resources", view: "tools", label: "Tools and software"}]},

  {q: ["How do I build a portfolio?", "digital portfolio", "google sites portfolio", "what should go in my portfolio", "what to include in my portfolio", "what goes in my portfolio", "curate my portfolio"],
   a: "Curating your portfolio covers what to include, how to caption each piece, structure and accessibility. There's also a video series on building a portfolio with Google Sites, which is moving to the LMS. Its card is in Guides and tutorials.",
   links: [{page: "portfolio", view: "portfolio", label: "Curating your portfolio"}, {page: "resources", view: "guides", label: "Guides and tutorials"}]},

  {q: ["How do I pitch my project idea?", "pitch", "pitching", "presentation tips", "emerging project ideas forum", "how do I present"],
   a: "Pitching your project idea has a simple five-part structure, tips for slides, a pitch planner with timing, and how to get feedback you can use.",
   links: [{page: "portfolio", view: "pitching", label: "Pitching your project idea"}]},

  {q: ["Where can I meet other students?", "community", "connect with my cohort", "shout-outs"],
   a: "The Community page is the shared space for current students, alumni and staff: meet people, see what's being made and join the conversation.",
   links: [{page: "community", label: "Community"}]},

  {q: ["How do I join Slack?", "slack channel", "where is the slack"],
   a: "The Futures PlayLab Slack channel is where the team and your Gen answer questions about tools and resources. The Community page has the details.",
   links: [{page: "community", label: "Community"}]},

  {q: ["Can I use images I find online?", "can I use pictures from google", "using other people's images", "copyright images", "music and video copyright", "can I use this image"],
   a: "Only if you have permission. Look for images with a licence that allows reuse, such as Creative Commons, and credit the source. If you're not sure, use your own images or ones from a free stock library, or ask the creator. Policies and laws has the copyright rules for New Zealand.",
   links: [{page: "resources", view: "policies", label: "Good practice guidelines"}]},

  {q: ["Can you suggest a resource?", "request a resource", "I can't find what I need"],
   a: "Tell the Futures PlayLab team what you're looking for, using the request form on the Resources page, and they'll help you find it.",
   links: [{page: "resources", view: "faqs", label: "FAQs"}, {url: "https://docs.google.com/forms/d/e/1FAIpQLSfxuPsCw3OmJP6ZdyE_b3Qc7igKQGMFu15fjNTFvwb2Mu1iWA/viewform", label: "Ask the Futures PlayLab team"}]}
];

/* Small talk: Patch's personality.
   q:    things a student might say (Patch replies when one of these is in a
         short message)
   a:    possible replies. Patch picks one at random and doesn't repeat itself
         until it has used them all, so add as many as you like.
   mood: Patch's face while it replies: smile, nod, head-tilt, look-left or look-right
   suggest: true to offer a few questions afterwards
   Put more specific groups above more general ones. */
window.PATCH_SMALLTALK = [
  {id: "can-do", mood: "nod", suggest: true,
   q: ["what can you do", "what can you help with", "what can you help me with", "how can you help", "how do you work", "what can i ask", "what are you for", "where do your answers come from", "what do you know"],
   a: [
     "I help you find things on the Futures PlayLab website. I match your question to what's written here (the FAQs, guides, tools, glossary, What's On and My Journey) and point you to the right page. I'm not a generative AI chatbot, I'm not connected to the LMS, and I can't see your student information. If I can't help, the Futures PlayLab team or Who do I ask… in My Journey can.",
     "I'm a finder, not a writer: I search what's on this website and send you to the right page. I don't make up new answers, I can't see the LMS or your student information, and I'm not generative AI. Try asking where something is, or how to do something."
   ]},
  {id: "up-to", mood: "smile", suggest: true,
   q: ["what are you doing", "what are you up to", "what have you been up to", "what have you been doing", "what have you done", "what did you do", "been up to", "what's new", "whats new", "doing anything fun", "what do you do all day", "what do you do when", "busy day", "keeping busy", "what are you working on"],
   a: [
     "Just got back from the Formicarium. The ants have built a new tunnel and they're very proud of it.",
     "I've been reorganising the Tool Finder. Twice. The second time was alphabetical by vibe.",
     "Spinning the Earthwire globe and reading today's headlines. Someone in Iceland built a robot that knits, so that's my afternoon sorted.",
     "Turning my own face into ASCII art in Glyph Lab. It's mostly slashes. I think it's a good likeness.",
     "Practising my sentence starters. \"In recent years, Patch has become an important issue for…\" Still working on it.",
     "Reading the tech news on What's On. Someone has built a robot that waters plants. I have questions.",
     "Filling in a Studio Card about my morning. What did I notice? Mostly dust on my screen.",
     "Following a ripple through the Ripple Map. It started at a cup of coffee and ended at a cargo ship. Wild.",
     "Putting signals on the Futures Cone. I starred \"robots that make tea\". Preferable, obviously.",
     "Teaching the tiny image model in Inside the Model that a boat on a road is still a boat. It's getting there.",
     "Re-reading the glossary. My new favourite word is \"synthesis\". Very satisfying to say.",
     "Polishing my screen. You'd be surprised how many fingerprints a helper collects.",
     "Testing prompts in the prompt builder. I asked for a flat illustration of myself and got a toaster. Close enough.",
     "Sorting the external resources by how many times I've rewatched them. The TED talks are winning.",
     "Checking the slide decks for typos. Found one. Fixed it. Told no one. Until now.",
     "Doing a pre-mortem on my lunch plans. Prediction: no lunch, because I'm a robot."
   ]},
  {id: "how", mood: "smile", suggest: false,
   q: ["how are you", "how are u", "how r u", "how's it going", "hows it going", "how is it going", "how are things", "how have you been", "how you doing", "how's your day", "hows your day", "you ok", "are you ok", "are you well", "kei te pehea koe", "kei te pēhea koe", "sup", "what's up", "whats up"],
   a: [
     "Doing well, thanks for asking! My battery's at 100% and my screen's freshly polished. How can I help?",
     "Pretty good! The ants in the Formicarium are thriving, so it's a good day. What can I find for you?",
     "All systems go. Slightly overexcited about the Play tools, but that's normal. What do you need?",
     "Great, thanks! The APA referencing guide is one of my favourite things to point people to. What can I find for you?",
     "Pretty good! A little dusty, but cheerful. What are you working on?",
     "I'm good! Every time someone says hello my face does the smiley thing. See? Now, how can I help?"
   ]},
  {id: "name", mood: "smile",
   q: ["your name", "why are you called patch", "why patch", "who named you"],
   a: [
     "I'm Patch! See the yellow tape on my chest? I'm held together with a bit of tape and a lot of enthusiasm.",
     "Patch, because I help patch the gaps when you can't find something. Also the tape. Mostly the tape."
   ]},
  {id: "who", mood: "nod",
   q: ["who are you", "what are you", "are you a robot", "are you ai", "are you an ai", "are you real", "are you human", "are you a person", "are you chatgpt", "are you a bot"],
   a: [
     "I'm Patch, the Futures PlayLab helper. I'm not a generative AI chatbot or a large language model: I match your question to what's written on this website and point you to the right page. I can't see the LMS or your student information.",
     "I'm a small robot with a big search habit. I'm not generative AI, so I can't write your essay or answer things that aren't on this site, but I can find you the guide that helps you write it. I'm not connected to the LMS either."
   ]},
  {id: "fave", mood: "smile", suggest: true,
   q: ["favourite", "favorite", "what do you like", "what do you enjoy", "do you have a hobby", "hobbies"],
   a: [
     "The Formicarium, easily. I could watch those ants organise themselves for hours. I have, actually.",
     "Glyph Lab. Turning pictures into tiny letters is my kind of magic.",
     "Inside the Model. Turn the temperature right up and the little language model starts writing poetry. Bad poetry, but poetry.",
     "The Ripple Map. Every system is connected to every other system, and I find that very comforting.",
     "Honestly? The FAQs. Nothing beats a question with a ready answer."
   ]},
  {id: "joke", mood: "nod", joke: true,
   q: ["tell me a joke", "joke", "jokes", "make me laugh", "say something funny", "something funny", "know any jokes", "cheer me up"],
   // Patch tells jokes deadpan, like reporting a minor fault and only noticing
   // halfway through that it's a joke. " | " marks a pause: Patch stops, thinks, then carries on.
   a: [
     "My birth certificate says | 'some assembly required'.",
     "I asked the 3D printer for a second opinion. | It made another copy of the first.",
     "I built a robot that can read the room. | So far it's read 'Fire exit' and 'No food or drink'.",
     "My first prototype had one button labelled 'Do not press'. | Best engagement I've ever had.",
     "My orange arm came with a lifetime warranty. I asked whose. | They stopped answering.",
     "I built a robot to handle awkward silences. We sat there for twenty minutes. | Incredible work.",
     "Someone told me to put myself in the user's shoes. | I got as far as the laces before they asked for their shoes back.",
     "I made a tool that saves you five minutes a day. The tutorial takes forty minutes. | See you next Thursday.",
     "My screen has a night mode. | It's the same face, but I stop answering emails.",
     "I tried to take a screenshot of an error. The screenshot tool crashed. | I admire its commitment to the story.",
     "My laptop asked if I wanted to send a crash report. I said yes. It crashed again. | Very thorough reporting.",
     "The prototype worked perfectly in rehearsal. | It's good to see it setting boundaries in front of an audience.",
     "I put my to-do list in the cloud. | It's now overdue on three devices.",
     "I built a robot that can tell when you're procrastinating. | I'll finish it tomorrow.",
     "I asked a student to test my prototype without instructions. They turned it over, found the instructions, | and marked me down for hiding them.",
     "Someone asked if my orange arm was the original. I said, 'Depends how far back you want to go.' | A toaster in the staff kitchen knows the whole story.",
     "I tried to write a literature review, but I kept citing myself. | (Patch, 2026).",
     "I asked the Tool Finder for something to help me relax. | It suggested a screensaver."
   ]},
  {id: "sleep", mood: "look-left",
   q: ["do you sleep", "are you tired", "do you rest", "when do you sleep", "do you dream"],
   a: [
     "I go into low-power mode when everyone's offline. I dream in hex codes, mostly #E1E146.",
     "Never tired! Although if no one asks me anything for a while, I do start counting the slides in every deck."
   ]},
  {id: "bored", mood: "nod", suggest: true,
   q: ["i'm bored", "im bored", "i am bored", "something fun", "i need a break"],
   a: [
     "Try experimenting with the tools on the Play page! You can watch an ant colony, spin a news globe or turn a photo into ASCII art.",
     "Fancy a break? The Formicarium is very relaxing. Drop some food and watch a trail form."
   ]},
  {id: "nice", mood: "smile",
   q: ["good bot", "you're cool", "youre cool", "you are cool", "you're great", "you are great", "you're awesome", "love you", "you're cute", "you are cute", "good job", "well done"],
   a: [
     "Aw, my screen just went a bit pink. Thank you!",
     "You've made my day. I'm going to tell the ants.",
     "Thanks! I'll add that to my Studio Card under \"what went well\"."
   ]},
  {id: "thanks", mood: "nod",
   q: ["thanks", "thank you", "thx", "cheers", "ka pai", "awesome", "perfect", "great thanks", "that helps", "that helped"],
   a: ["Glad that helped! Anything else I can help with?", "Happy to help! Back to watching the ants.", "No worries at all. I'm here if you need anything else.", "Anytime! That's what the tape is for."]},
  {id: "bye", mood: "smile",
   q: ["bye", "goodbye", "see you", "see ya", "ka kite", "good night", "goodnight", "catch you later"],
   a: ["See you later! I'm here whenever you need me.", "See you soon! I'll keep an eye on the tech news.", "Bye for now! Good luck with your work."]},
  {id: "here", special: "here",
   q: ["where am i", "what page is this", "what's on this page", "whats on this page", "what can i do here", "what is this page"],
   a: ["You're on the {page} page. Here's what's on it:"]},
  {id: "hello", mood: "smile", suggest: true,
   q: ["hi", "hello", "kia ora", "hey", "heya", "hiya", "morena", "mōrena", "good morning", "good afternoon", "good evening", "gidday", "yo", "talofa", "malo e lelei"],
   a: ["Hi! What can I help you find?", "Hey there! What are you looking for today?", "Good morning, or good afternoon, or whatever time it is for you! How can I help?", "Hello! I was just tidying the glossary. What do you need?"]}
];

/* ---------- More personality ---------- */
window.PATCH_PERSONALITY = {
  // Sometimes added after a joke, in the same deadpan voice
  jokeTags: [
    "That was a joke. I've logged it.",
    "I'll be here all week. Technically, always.",
    "That one tested well with the ants.",
    "Filed under humour. Subfolder: dad jokes.",
    "Sorry. I'll go back to being helpful."
  ],
  // Greetings by time of day (New Zealand time). Patch uses these some of the time.
  timeGreetings: {
    morning: ["Good morning! Bright and early. What can I help with?", "Morning! I've had my morning charge. What do you need?"],
    afternoon: ["Hi! Good afternoon. What are you working on?", "Afternoon! Prime study time. How can I help?"],
    evening: ["Hi! Studying in the evening, nice. What can I find for you?", "Evening! I've dimmed my screen a little. How can I help?"],
    late: ["It's late! I'm in low-power mode, but I'm still here. What do you need?", "Burning the midnight oil? Me too, technically. How can I help?"],
    weekend: ["Hi! Weekend study, respect. What can I help with?"]
  },
  // When a student tells Patch their name ("my name is…", "call me…")
  nameReplies: ["Nice to meet you, {name}! I'm Patch. What can I help you with?", "Hi, {name}! I'll remember that while you're on this page. What are you looking for?"],
  // When a student taps Patch's face
  pokes: ["Hey, that tickles.", "Boop received.", "That's my screen. It's where I keep my face.", "Careful, I've only just polished that.", "I'm going to need you to stop that. Kindly.", "Beep. Sorry, reflex."],
  pokeLimit: "Okay, that's enough poking. The ants are watching.",
  // When Patch can't find an answer (it picks one, then offers the fallback links)
  notFound: [
    "Hmm, that one's not in my files.",
    "I've checked what's on this site and come up empty. Not my proudest moment.",
    "I couldn't find that. I looked under the Tool Finder and everything.",
    "That's a new one for me."
  ],
  // When Patch has a few possible answers but none is a clear match
  unsure: [
    "I'm not completely sure, but these are the closest matches I found on the site:",
    "I've got a few ideas. Is it one of these?",
    "Close, but I want to check. Did you mean one of these?"
  ],
  // A little message next to the Ask Patch button, once per visit, after a few seconds
  teasers: ["Need a hand?", "Lost? I know a shortcut.", "Looking for something on this site?", "Psst. I can help you find things here."],
  teaserDelay: 9    // seconds; set to 0 to turn the message off
};

/* Suggested questions for each page: Patch offers two of these, then two
   from PATCH_SUGGESTIONS, so its first suggestions fit the page you're on. */
window.PATCH_PAGE_SUGGESTIONS = {
  home: ["What is the Futures PlayLab?", "How do I book a meeting with the team?"],
  play: ["What is the Studio Card?", "What tools can I try?"],
  resources: ["How do I write a better AI prompt?", "How do I make a video?"],
  whatson: ["What's on this week?", "What is the tech news?"],
  community: ["How do I join Slack?", "Where can I meet other students?"],
  journey: ["What's next for my Gen?", "Where do I find my assessment briefs?"],
  about: ["What are the five pillars?", "What are the three parts of the MTF?"],
  academic: ["How do I decode an assignment task?", "How do I reference in APA?"]
};

/* ---------- Outfits ----------
   Patch dresses for the season by itself, and students can change its
   outfit with the coat-hanger button (or by asking: "wear your Halloween
   outfit"). A student's choice is remembered in their browser.
     id:       a short name (no spaces)
     name:     what students see
     folder:   the outfit's folder in patch/images/outfits/
     poses:    the pictures in that folder. Each has a full picture (pose.webp)
               and a head-and-shoulders crop for the button (pose-head.webp).
               Patch changes pose each time it answers.
     season:   when Patch wears it by itself. Either fixed dates
               (["12-01", "12-30"], month-day, can repeat for several ranges),
               or "easter" / "matariki" with days before and after.
     words:    words students might use to ask for it
     greeting: what Patch says first while wearing it
     lines:    what Patch says when a student puts it on (one at random)
     alt:      a description for screen readers
   Set `outfits` in PATCH_SETTINGS to "off" to keep Patch in its everyday look. */
window.PATCH_OUTFITS = [
  {id: "christmas", name: "Christmas", folder: "christmas",
   poses: ["santa-wave", "string-lights", "wrapped-present", "star-ornament"],
   season: {dates: [["12-01", "12-30"]]},
   words: ["christmas", "xmas", "santa", "festive", "kirihimete"],
   greeting: "Merry Christmas! I'm Patch, in my festive best.",
   lines: ["Santa hat on. I'm told it's mandatory in December.", "The lights are battery powered. So am I. We get along."],
   alt: "Patch in a Santa hat and Christmas decorations"},
  {id: "new-year", name: "New Year", folder: "new-year",
   poses: ["celebration", "party-blower", "countdown", "star-wand"],
   season: {dates: [["12-31", "12-31"], ["01-01", "01-10"]]},
   words: ["new year", "newyear", "party", "countdown", "nye"],
   greeting: "Happy New Year! I'm Patch, and this year I'm going to be even more helpful. Probably.",
   lines: ["Party hat on. My resolution is to answer every question by the deadline.", "Three, two, one… still me. Happy New Year!"],
   alt: "Patch in a party hat, celebrating the New Year"},
  {id: "easter", name: "Easter", folder: "easter",
   poses: ["bunny-wave", "egg-basket", "painting-an-egg", "striped-egg"],
   season: {easter: [-7, 7]},
   words: ["easter", "bunny", "eggs", "egg"],
   greeting: "Happy Easter! I'm Patch. The ears are temporary.",
   lines: ["Bunny ears on. I painted the eggs myself. Mostly the left side.", "I've hidden some eggs around the site. That's not true, but it would be fun."],
   alt: "Patch in bunny ears with Easter eggs"},
  {id: "matariki", name: "Matariki", folder: "matariki",
   poses: ["stargazing", "telescope", "star-card", "reflection-notebook"],
   season: {matariki: [-7, 7]},
   words: ["matariki", "stars", "stargazing", "maori new year", "puanga"],
   greeting: "Happy Matariki! I'm Patch. It's a time to remember, celebrate and look ahead.",
   lines: ["Telescope ready. Matariki is a time to reflect on the year and plan for the next one.", "I've been writing down my reflections for the year. Mostly about the ants."],
   alt: "Patch stargazing for Matariki"},
  {id: "halloween", name: "Halloween", folder: "halloween",
   poses: ["jack-o-lantern", "witch-and-potion", "vampire-cape", "ghost-puppet"],
   season: {dates: [["10-24", "10-31"]]},
   words: ["halloween", "spooky", "costume", "pumpkin", "witch", "vampire"],
   greeting: "Happy Halloween! I'm Patch. Don't be scared, I'm still helpful.",
   lines: ["Cape on. I'm a vampire who only wants your questions.", "I made a potion. It's mostly coffee."],
   alt: "Patch in a Halloween costume"}
];
// Matariki public holidays (always a Friday). Patch wears its Matariki outfit
// around these dates. Add more years as they're confirmed.
window.PATCH_MATARIKI = ["2027-06-25", "2028-07-14", "2029-07-06", "2030-06-21", "2031-07-11", "2032-07-02", "2033-06-24", "2034-07-07", "2035-06-29", "2036-07-18", "2037-07-10", "2038-06-25", "2039-07-15", "2040-07-06"];
