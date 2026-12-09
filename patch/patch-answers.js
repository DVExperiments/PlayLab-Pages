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
  tagline: "Quick help for the Futures PlayLab",
  greeting: "Kia ora, I'm Patch! Ask me anything about the Futures PlayLab, your programme, or where to find things on this site.",
  // Where links go:
  //  "site":  the page on the Google Site (stays inside the site, but opens
  //           the top of the page; Patch says which section to choose)
  //  "pages": the page itself, opened straight to the right section (opens
  //           outside the Google Site, in a new tab)
  links: "site",
  // Where students go when Patch can't help
  fallback: {
    text: "I couldn't find an answer to that one. The Futures PlayLab team can help.",
    links: [
      {label: "Ask the Futures PlayLab team", url: "https://docs.google.com/forms/d/e/1FAIpQLSfxuPsCw3OmJP6ZdyE_b3Qc7igKQGMFu15fjNTFvwb2Mu1iWA/viewform"},
      {label: "Who do I ask…", page: "journey", view: "who"}
    ]
  },
  // Show the widget on these pages (the page names in PAGES below). Leave
  // the list empty to show it on every page that loads Patch.
  showOn: []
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
  {title: "My programme", tone: "butter", questions: ["Where do I find my assessment briefs?", "When is my next onsite day?", "How do I ask for an extension?", "What are the three parts of the MTF?"]},
  {title: "Getting help", tone: "mint", questions: ["Who do I ask about my course?", "I need support or wellbeing help", "I can't log in", "Where is the Futures PlayLab?"]},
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
  ["assessment", "assessments", "assignment", "assignments", "brief", "briefs", "essay", "submission", "submit"],
  ["ai", "genai", "chatgpt", "claude", "copilot", "gemini", "artificial intelligence", "generative"],
  ["prompt", "prompts", "prompting"],
  ["event", "events", "workshop", "workshops", "drop-in", "dropin", "calendar", "whats on", "what's on", "happening"],
  ["onsite", "on-site", "campus", "in person", "venue"],
  ["wellbeing", "wellness", "stress", "stressed", "anxious", "struggling", "counselling", "support"],
  ["login", "log in", "password", "sign in", "it", "access"],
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
   a: "The Futures PlayLab is the academyEX space for hands-on experimentation, creative practice and critical engagement with emerging technologies. It was developed alongside the Master of Technological Futures, and you don't need to be a technical expert to use it.",
   links: [{page: "about", view: "overview", label: "About the Futures PlayLab"}, {page: "home", label: "Start exploring"}]},

  {q: ["Where is the Futures PlayLab?", "where are you", "address", "how do I get there", "visit the playlab", "location"],
   a: "The Futures PlayLab is at 99 Khyber Pass Road, Grafton, Tāmaki Makaurau Auckland.",
   links: [{page: "about", view: "visit", label: "Visit and contact"}]},

  {q: ["What's on this week?", "what's happening", "upcoming events", "next workshop", "what events are coming up"],
   a: "Here's what's coming up. Workshops, drop-ins and onsite days are all on the What's On page.",
   special: "events",
   links: [{page: "whatson", view: "calendar", label: "Futures PlayLab calendar"}, {page: "whatson", view: "aex", label: "academyEX events"}]},

  {q: ["How do I book a meeting with the team?", "book a meeting", "make an appointment", "one on one help with the playlab team"],
   a: "You can book a time with the Futures PlayLab team on the What's On page.",
   links: [{page: "whatson", view: "meet", label: "Book a meeting"}]},

  {q: ["What is the tech news?", "tech news", "news brief", "latest technology news"],
   a: "Each week the What's On page collects a short brief of tech news worth knowing about.",
   links: [{page: "whatson", view: "news", label: "Tech news"}]},

  {q: ["How do I ask for an extension?", "I need more time for my assignment", "can I get an extension"],
   a: "Extension requests go to Richard Roa. Ask as early as you can, before the due date.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["Who do I ask about my course?", "academic question", "question about course content", "who is the programme lead"],
   a: "For academic questions about the programme and your learning, start with the Programme Lead, Claudio Aguayo.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["I need support or wellbeing help", "I'm struggling", "student support", "wellbeing services", "I'm stressed"],
   a: "Dylan Verdonkschot in Student Support can help with support while you study and point you to wellbeing services. If you're in immediate danger, call 111. For free support any time, call or text 1737 to talk to a trained counsellor.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["I can't log in", "login problems", "IT help", "technical problem", "forgot password"],
   a: "Contact IT help for log-in and technical support.",
   links: [{page: "journey", view: "who", label: "Who do I ask…"}]},

  {q: ["Where do I find my assessment briefs?", "assessment due dates", "where do I submit", "course outlines"],
   a: "Assessment briefs, due dates and submission are in the LMS, under each course. Your Gen's key dates are also in My Journey.",
   links: [{page: "journey", view: "find", label: "Where can I find…"}, {page: "journey", view: "dates", label: "Key dates"}]},

  {q: ["When is my next onsite day?", "onsite days", "when do we meet in person", "key dates for my gen"],
   a: "My Journey shows the onsite days, weekly sessions, assessments and breaks for your Gen. Choose your Gen and it shows what's next.",
   links: [{page: "journey", view: "dates", label: "Key dates"}, {page: "journey", view: "timeline", label: "Where am I now?"}]},

  {q: ["Am I on track?", "what should I have done by now", "milestone checklist"],
   a: "The milestone checklist in My Journey shows what you should have done by now, for your Gen and your week.",
   links: [{page: "journey", view: "checklist", label: "Am I on track?"}]},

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
   links: [{page: "academic", view: "search", label: "Search smarter"}]},

  {q: ["How do I write a good introduction?", "structure an essay", "body paragraph", "write a conclusion", "academic writing help"],
   a: "An introduction usually has five parts: overall topic, key terms, relevance, main aim and outline. Anatomy of writing takes an example apart sentence by sentence, and the Sentence starters help you begin.",
   links: [{page: "academic", view: "anatomy", label: "Anatomy of writing"}, {page: "academic", view: "starters", label: "Sentence starters"}]},

  {q: ["I'm new to study", "it's been a while since I studied", "back to study", "academic literacy"],
   a: "Start with Academic literacy. Five short steps take you from what master's-level writing expects to a practice task, with activities along the way.",
   links: [{page: "academic", view: "start", label: "Academic literacy"}]},

  {q: ["What is the Studio Card?", "reflect on a tool", "studio card"],
   a: "The Studio Card is a short reflection you fill in after trying a tool: what you did, what you noticed and what you'd do next. It can go straight into your digital portfolio.",
   links: [{page: "play", view: "studio", label: "Studio Card"}]},

  {q: ["What tools can I try?", "playground", "experiments to try", "interactive tools"],
   a: "The Playground has experimental tools you can try right in the page, from systems maps to an ant colony. Find tools and software for your own projects in Resources too.",
   links: [{page: "play", view: "playground", label: "Playground"}, {page: "resources", view: "tools", label: "Tools and software"}]},

  {q: ["How do I make a video?", "video editing", "make a film"],
   a: "Resources has video guides and a Tool Finder with free and paid video software.",
   links: [{page: "resources", view: "guides", label: "Guides and tutorials"}, {page: "resources", view: "tools", label: "Tools and software"}]},

  {q: ["How do I build a portfolio?", "digital portfolio", "google sites portfolio"],
   a: "There's a video collection on building a portfolio with Google Sites in Guides and tutorials.",
   links: [{page: "resources", view: "guides", label: "Guides and tutorials"}]},

  {q: ["Where can I meet other students?", "community", "connect with my cohort", "shout-outs"],
   a: "The Community page is the shared space for current students, alumni and staff: meet people, see what's being made and join the conversation.",
   links: [{page: "community", label: "Community"}]},

  {q: ["How do I join Slack?", "slack channel", "where is the slack"],
   a: "The Futures PlayLab Slack channel is where the team and your cohort answer questions about tools and resources. The Community page has the details.",
   links: [{page: "community", label: "Community"}]},

  {q: ["Can you suggest a resource?", "request a resource", "I can't find what I need"],
   a: "Tell the Futures PlayLab team what you're looking for and they'll find it for you.",
   links: [{page: "resources", view: "faqs", label: "FAQs"}, {url: "https://docs.google.com/forms/d/e/1FAIpQLSfxuPsCw3OmJP6ZdyE_b3Qc7igKQGMFu15fjNTFvwb2Mu1iWA/viewform", label: "Ask the Futures PlayLab team"}]}
];

/* Replies to small talk. */
window.PATCH_SMALLTALK = [
  {q: ["hi", "hello", "kia ora", "hey", "morena", "good morning"], a: "Kia ora! What can I help you find?"},
  {q: ["thanks", "thank you", "cheers", "ka pai", "awesome"], a: "Ka pai! Anything else I can help with?"},
  {q: ["who are you", "what are you", "are you a robot", "are you ai"], a: "I'm Patch, the Futures PlayLab helper. I'm not an AI chatbot: I search what's on this site and point you to the right place."},
  {q: ["bye", "goodbye", "ka kite"], a: "Ka kite anō! I'm here whenever you need me."}
];
