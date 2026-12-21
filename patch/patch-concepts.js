/* ============================================================
   PATCH: CONCEPTS
   Short, plain-language explanations of ideas, methods and tools taught
   in the MTF and used in the Futures PlayLab. Patch uses these to answer
   "What is…?" and "How do I…?" questions.
     term:  the name
     aka:   other names or spellings students might use
     a:     what it is, in two or three sentences
     try:   a quick way to try it (optional)
     links: where to go next on the site (optional; same format as
            PATCH_ANSWERS in patch-answers.js)
   To add a concept, copy one, change it, and keep the commas.
   See patch/HOW-TO-UPDATE.md.
   ============================================================ */
window.PATCH_CONCEPTS = [

  /* ---------- Design and making ---------- */
  {term: "Prototyping", aka: ["prototype", "prototypes", "make a prototype"],
   a: "A prototype is an early, rough version of an idea that you can test. Prototyping is making one quickly and cheaply so you can learn what works before you invest more time. It can be a paper sketch, a cardboard model, a clickable mock-up or a role-play.",
   try: "Make the roughest version that answers one question, show it to someone, and change it based on what you learn.",
   links: [{page: "resources", view: "guides", label: "Prototyping guides"}, {page: "resources", view: "external", label: "External resources"}]},

  {term: "Low-fidelity and high-fidelity prototypes", aka: ["low fidelity", "high fidelity", "lo-fi", "hi-fi", "low-fi", "paper prototype", "paper prototyping"],
   a: "A low-fidelity prototype is quick and rough, like a paper sketch or a cardboard model, and is good for testing the idea. A high-fidelity prototype looks and works much like the real thing, and is good for testing details. Start low and move up as your idea firms up.",
   try: "Sketch three versions of a screen or product on paper in ten minutes before opening any software.",
   links: [{page: "resources", view: "guides", label: "Prototyping guides"}]},

  {term: "Wireframe", aka: ["wireframes", "wireframing", "mock-up", "mockup", "mockups"],
   a: "A wireframe is a simple black-and-white layout of a screen or page. It shows where things go, such as headings, buttons and images, without colours or final content, so you can plan structure before design.",
   try: "Draw boxes for each part of your page on paper, label them, then test whether someone can find what they need.",
   links: [{page: "resources", view: "tools", label: "Design tools"}]},

  {term: "Brainstorming", aka: ["brainstorm", "brain storming", "generate ideas", "coming up with ideas"],
   a: "Brainstorming is generating lots of ideas quickly, without judging them yet. Quantity comes first: wild ideas are welcome, and you build on each other's ideas. You sort and choose afterwards.",
   try: "Set a timer for five minutes and write one idea per sticky note. Aim for twenty. Then group them and pick three to explore.",
   links: [{page: "resources", view: "tools", label: "Whiteboard and collaboration tools"}]},

  {term: "Mind mapping", aka: ["mind map", "mindmap", "mind maps", "mindmapping", "concept map", "spider diagram"],
   a: "A mind map puts a central idea in the middle and branches out to related ideas, which branch out again. It helps you see connections, organise your thinking and spot gaps. It's useful for planning an essay or exploring a topic.",
   try: "Write your topic in the centre of a page, add four main branches, then keep branching for ten minutes without stopping.",
   links: [{page: "academic", view: "anatomy", label: "Plan first: map your ideas"}]},

  {term: "Ideation", aka: ["ideate", "idea generation"],
   a: "Ideation is the stage of a design process where you generate and develop ideas. Methods include brainstorming, sketching, mind mapping and \"How might we…?\" questions.",
   try: "Turn your problem into three \"How might we…?\" questions, then brainstorm ideas for each.",
   links: [{page: "resources", view: "guides", label: "Design thinking guides"}]},

  {term: "How might we questions", aka: ["how might we", "hmw", "hmw questions"],
   a: "A \"How might we…?\" question reframes a problem as an open opportunity. \"How\" assumes a solution exists, \"might\" makes it safe to try ideas, and \"we\" makes it shared. For example: \"How might we make onboarding feel welcoming for new staff?\"",
   try: "Take a problem statement and write five different \"How might we…?\" versions of it, from narrow to broad."},

  {term: "Design thinking", aka: ["design-thinking", "human-centred design", "human centred design", "human-centered design", "hcd"],
   a: "Design thinking is a human-centred way of solving problems. It usually moves through understanding people (empathise), defining the problem, generating ideas, prototyping and testing, and you loop back as you learn.",
   try: "Interview two people about a problem before you suggest any solution.",
   links: [{page: "resources", view: "guides", label: "Design thinking guides"}, {page: "resources", view: "external", label: "External resources"}]},

  {term: "Double Diamond", aka: ["double diamond model", "discover define develop deliver"],
   a: "The Double Diamond is a design process model with four stages: Discover and Define (the first diamond, finding the right problem), then Develop and Deliver (the second diamond, finding the right solution). Each diamond opens up options, then narrows them down.",
   links: [{page: "resources", view: "guides", label: "Design thinking guides"}]},

  {term: "Empathy map", aka: ["empathy mapping", "empathy maps", "empathise", "empathize", "empathy"],
   a: "An empathy map captures what a person says, thinks, does and feels about a situation. It helps a team build a shared understanding of the people they're designing for, usually after interviews or observation.",
   try: "Draw four boxes (says, thinks, does, feels) and fill them in for one person you've spoken to."},

  {term: "Persona", aka: ["personas", "user persona", "user personas"],
   a: "A persona is a short, realistic profile of a type of person you're designing for, based on research. It includes their goals, needs, frustrations and context, so the team keeps real people in mind. Base personas on evidence, not stereotypes.",
   try: "Write a one-page persona from three interviews: a name, a quote, their goals and their biggest frustration."},

  {term: "Journey map", aka: ["journey mapping", "customer journey", "user journey", "experience map", "service blueprint"],
   a: "A journey map shows the steps a person goes through to reach a goal, and how they feel at each step. It highlights pain points and moments that matter, which become opportunities for design.",
   try: "List the steps someone takes to use a service, then mark each step with a happy, neutral or frustrated face."},

  {term: "User testing", aka: ["usability testing", "user test", "testing with users", "test my prototype", "playtest", "playtesting"],
   a: "User testing is watching real people try your prototype so you can see what works and what doesn't. You give them a task, stay quiet, and note where they hesitate or get stuck. Five people usually reveal most of the big problems.",
   try: "Ask someone to complete one task with your prototype while thinking aloud. Don't help them; just take notes."},

  {term: "Iteration", aka: ["iterate", "iterative", "iterating", "iterative design"],
   a: "Iteration means improving something in repeated cycles: make, test, learn, change, and go again. Each round gets you closer to something that works. The Futures PlayLab cycle is Explore, Make, Test, Break, Reflect, Adapt.",
   links: [{page: "about", view: "overview", label: "About the Futures PlayLab"}]},

  {term: "Minimum viable product", aka: ["mvp", "minimum viable"],
   a: "A minimum viable product (MVP) is the simplest version of a product that real people can use, so you can learn whether it's worth building further. It does one thing well, rather than many things badly."},

  {term: "Storyboarding", aka: ["storyboard", "storyboards"],
   a: "A storyboard is a sequence of simple sketches showing how something happens step by step, like a comic strip. Designers use it to show how someone would experience an idea, and presenters use it to plan the flow of a talk or video.",
   try: "Draw six boxes and sketch, in stick figures, someone discovering, using and benefiting from your idea."},

  {term: "Affinity mapping", aka: ["affinity diagram", "affinity diagramming", "clustering", "grouping sticky notes"],
   a: "Affinity mapping is sorting lots of notes or observations into groups by theme. It helps make sense of research data and spot patterns, such as common needs or frustrations.",
   try: "Write one observation per sticky note, then move them into clusters without talking. Name each cluster at the end."},

  {term: "Design sprint", aka: ["sprint", "design sprints"],
   a: "A design sprint is a short, structured process, often a few days, for moving from a problem to a tested prototype. A team maps the problem, sketches ideas, decides on one, prototypes it and tests it with real people. Part 1 of the MTF starts with an introductory design sprint.",
   links: [{page: "journey", view: "timeline", label: "My learning journey"}]},

  {term: "Co-design", aka: ["codesign", "co design", "participatory design", "co-creation", "cocreation"],
   a: "Co-design means designing with the people who'll be affected, not just for them. Their knowledge and experience shape the problem and the solution, as partners throughout the process.",
   try: "Invite two people affected by your project to sketch ideas with you, rather than reacting to yours.",
   links: [{page: "methods", view: "codesign", label: "Co-design and stakeholders"}]},

  {term: "Feedback", aka: ["giving feedback", "peer feedback", "critique", "crit", "i like i wish what if"],
   a: "Good feedback is specific, kind and useful. A simple structure is \"I like…, I wish…, What if…?\": something that works, something to improve, and an idea to try.",
   try: "Give feedback on a classmate's work using one \"I like\", one \"I wish\" and one \"What if\"."},

  /* ---------- Systems and futures ---------- */
  {term: "Systems thinking", aka: ["systems", "system thinking", "whole systems", "complex systems", "complexity"],
   a: "Systems thinking looks at how the parts of a situation connect and affect each other over time, rather than at each part on its own. It helps you see why problems persist and where a small change could make a big difference.",
   try: "Map a problem in the Ripple Map: start with one change and follow how it spreads.",
   links: [{page: "methods", view: "systems", label: "Systems thinking"}, {page: "play", view: "tool-ripple-map", label: "Ripple Map"}, {page: "play", view: "tool-feedback-lab", label: "Feedback Lab"}]},

  {term: "Systems map", aka: ["system map", "systems mapping", "mapping a system", "map a system"],
   a: "A systems map is a picture of the parts of a system (people, organisations, technologies, resources) and the connections between them. It helps you understand who and what is involved, and how a change in one place might affect others.",
   try: "Put your topic in the middle, add everything that affects it, then draw arrows showing what influences what.",
   links: [{page: "methods", view: "systems", label: "Systems thinking"}, {page: "play", view: "tool-ripple-map", label: "Ripple Map"}]},

  {term: "Feedback loop", aka: ["feedback loops", "reinforcing loop", "balancing loop", "causal loop", "causal loop diagram", "vicious cycle", "virtuous cycle"],
   a: "A feedback loop is when a change feeds back to affect itself. A reinforcing loop amplifies change (more users attract more users), and a balancing loop pushes things back towards stability (a thermostat). A causal loop diagram maps these loops with arrows.",
   links: [{page: "methods", view: "systems", label: "Systems thinking"}, {page: "play", view: "tool-feedback-lab", label: "Feedback Lab"}, {page: "play", view: "tool-ripple-map", label: "Ripple Map"}]},

  {term: "Leverage points", aka: ["leverage point", "leverage"],
   a: "Leverage points are places in a system where a small change can make a big difference. Changing goals, rules or the way people think about a system often has more effect than changing numbers like budgets.",
   links: [{page: "methods", view: "systems", label: "Systems thinking"}]},

  {term: "Emergence", aka: ["emergent", "emergent behaviour", "self-organisation", "self organising"],
   a: "Emergence is when a whole system shows patterns that none of its parts plan or control, like an ant colony building trails from each ant following simple rules. It's a key idea in complex systems.",
   try: "Watch emergence happen in the Formicarium: drop some food and see a trail form.",
   links: [{page: "play", view: "tool-formicarium", label: "Formicarium"}]},

  {term: "Futures thinking", aka: ["futures", "futures studies", "foresight", "strategic foresight", "futures literacy"],
   a: "Futures thinking explores many possible futures rather than trying to predict one. It uses methods such as horizon scanning, scenarios and backcasting to help people prepare for change and shape the future they want.",
   links: [{page: "methods", view: "futures", label: "Futures thinking"}, {page: "resources", view: "prompting", label: "AI prompting: Futures and strategy"}, {page: "about", view: "pillars", label: "Five pillars"}]},

  {term: "Futures cone", aka: ["future cone", "cone of possibility", "possible plausible probable preferable"],
   a: "The futures cone sorts futures into possible (could happen), plausible (could reasonably happen), probable (likely) and preferable (what we want). It reminds you that the future isn't one fixed path.",
   try: "Open the worked example in Futures Cone, then place three signals of your own on the cone.",
   links: [{page: "methods", view: "futures", label: "Futures thinking"}, {page: "play", view: "tool-futures-cone", label: "Futures Cone"}]},

  {term: "Signals of change", aka: ["signals", "weak signals", "signal", "weak signal"],
   a: "A signal is a small, early sign that something might be changing, like a new product, a strange news story or an unusual behaviour. Collecting signals helps you notice change before it becomes a trend.",
   try: "Spin the Earthwire globe and find one story that hints at a possible future. Note it as a signal.",
   links: [{page: "methods", view: "futures", label: "Futures thinking"}, {page: "play", view: "tool-earthwire", label: "Earthwire"}, {page: "play", view: "tool-futures-cone", label: "Futures Cone"}]},

  {term: "Drivers of change", aka: ["drivers", "driver of change", "trends", "trend", "megatrends", "megatrend"],
   a: "Drivers of change are the forces pushing the future in a direction, such as an ageing population, climate change or new technology. Megatrends are the biggest, long-term drivers that affect almost everything.",
   links: [{page: "methods", view: "futures", label: "Futures thinking"}]},

  {term: "Horizon scanning", aka: ["horizon scan", "environmental scanning", "scanning"],
   a: "Horizon scanning is systematically looking for early signs of change that could affect you, across technology, society, the economy, the environment and politics.",
   links: [{page: "methods", view: "scanning", label: "Horizon scanning"}]},

  {term: "Scenarios", aka: ["scenario planning", "scenario", "future scenarios", "scenario building"],
   a: "Scenarios are several different, plausible stories about how the future could unfold. They aren't predictions: they help you test plans against different possibilities and spot risks and opportunities.",
   try: "Pick two big uncertainties, make them the two axes of a grid, and describe the four futures in the corners.",
   links: [{page: "methods", view: "scenarios", label: "Scenarios"}, {page: "play", view: "tool-futures-cone", label: "Futures Cone"}]},

  {term: "Backcasting", aka: ["back casting", "backcast"],
   a: "Backcasting starts with a future you want, then works backwards to today to find the steps that would get you there. It's the opposite of forecasting, which starts from today and extends trends forward.",
   try: "In Futures Cone, star the future you'd prefer, then use Work backwards to find one step you could take this month.",
   links: [{page: "methods", view: "horizons", label: "Three Horizons and backcasting"}, {page: "play", view: "tool-futures-cone", label: "Futures Cone"}]},

  {term: "Three Horizons", aka: ["three horizons framework", "3 horizons", "h1 h2 h3"],
   a: "Three Horizons is a futures framework. Horizon 1 is the current way of doing things, Horizon 3 is the emerging future, and Horizon 2 is the messy transition between them, where innovation happens.",
   links: [{page: "methods", view: "horizons", label: "Three Horizons and backcasting"}]},

  {term: "PESTLE and STEEP", aka: ["pestle", "pestel", "pest", "steep", "steeple", "pestle analysis", "steep analysis"],
   a: "PESTLE and STEEP are checklists for scanning the big forces around a topic: Political, Economic, Social, Technological, Legal and Environmental (PESTLE), or Social, Technological, Economic, Environmental and Political (STEEP).",
   links: [{page: "methods", view: "scanning", label: "Horizon scanning"}]},

  {term: "SWOT analysis", aka: ["swot", "strengths weaknesses opportunities threats"],
   a: "A SWOT analysis lists Strengths and Weaknesses (inside an organisation or idea) and Opportunities and Threats (outside it). It's a quick way to take stock before a decision.",
   try: "Draw a 2 × 2 grid and fill each box with three points for your project idea."},

  {term: "Stakeholder mapping", aka: ["stakeholder map", "stakeholders", "stakeholder analysis", "who is affected"],
   a: "Stakeholder mapping identifies everyone affected by or able to influence a project, and how much. A common version places stakeholders on a grid of interest against influence, and asks who's missing.",
   try: "List everyone your project affects, then circle the people who aren't usually asked.",
   links: [{page: "methods", view: "codesign", label: "Co-design and stakeholders"}]},

  {term: "Theory of change", aka: ["toc", "logic model"],
   a: "A theory of change explains how and why your activities should lead to the outcomes you want, step by step, including the assumptions behind each step."},

  {term: "Disruptive innovation", aka: ["disruption", "disruptive technology", "disrupt", "disruptive"],
   a: "Disruptive innovation is when a new technology or business model changes how a whole sector works, often starting small or cheap and then overtaking established ways. In Part 1, the Disruption Report explores how technologies could disrupt a sector or system.",
   links: [{page: "journey", view: "timeline", label: "My learning journey"}]},

  {term: "Emerging technologies", aka: ["emerging technology", "emerging tech", "new technologies", "edt", "emerging digital technologies"],
   a: "Emerging technologies are technologies that are new or developing fast and could have a big impact, such as generative AI, extended reality (XR), robotics, the Internet of Things and digital twins. Part 1 of the MTF starts by exploring them.",
   links: [{page: "about", view: "programme", label: "The MTF programme"}]},

  {term: "Hype cycle", aka: ["gartner hype cycle", "hype"],
   a: "The hype cycle describes how expectations for a new technology often rise to a peak of excitement, fall into disappointment, then slowly recover as real, practical uses emerge. It's a reminder to look past the hype."},

  /* ---------- Technology ---------- */
  {term: "Artificial intelligence", aka: ["ai", "artificial intelligence"],
   a: "Artificial intelligence (AI) is technology that performs tasks that usually need human intelligence, such as recognising images, understanding language or making predictions. Most AI today learns patterns from large amounts of data.",
   links: [{page: "resources", view: "prompting", label: "AI prompting"}, {page: "resources", view: "policies", label: "AI guidelines"}]},

  {term: "Generative AI", aka: ["genai", "gen ai", "generative", "chatbots", "chatgpt", "large language model", "large language models", "llm", "llms"],
   a: "Generative AI creates new content, such as text, images, audio or code, in response to a prompt. Tools like ChatGPT and Claude use large language models, which predict likely words based on patterns in huge amounts of text. They can be very useful, but they can also be wrong or invent sources, so check everything.",
   try: "In Inside the Model, watch a tiny language model choose its next word, then change its temperature and see how its writing changes.",
   links: [{page: "resources", view: "prompting", label: "AI prompting"}, {page: "academic", view: "back", label: "Using GenAI in your study"}, {page: "play", view: "tool-inside-the-model", label: "Inside the Model"}]},

  {term: "Machine learning", aka: ["ml", "machine-learning", "training data", "model training"],
   a: "Machine learning is a type of AI where a computer learns patterns from examples (training data) instead of following rules written by a person. The quality and fairness of the data shape what it learns.",
   try: "Train the tiny image model in Inside the Model and watch its learning curve, then check which groups of pictures it gets wrong.",
   links: [{page: "play", view: "tool-inside-the-model", label: "Inside the Model"}]},

  {term: "AI hallucination", aka: ["hallucination", "hallucinations", "hallucinate", "makes things up", "fake references"],
   a: "A hallucination is when an AI tool confidently gives information that's wrong or made up, such as a reference that doesn't exist. Always check facts and sources against the original.",
   links: [{page: "academic", view: "search", label: "Check it's a good source"}]},

  {term: "Algorithmic bias", aka: ["ai bias", "bias in ai", "algorithm bias", "biased algorithms"],
   a: "Algorithmic bias is when a system produces unfair results for some groups, often because of the data it learned from or how it was designed. It's why it matters who builds a technology, with what data, and who checks it.",
   try: "In Inside the Model, train an image model on lopsided pictures, then test it on every group to see where it fails.",
   links: [{page: "play", view: "tool-inside-the-model", label: "Inside the Model"}]},

  {term: "Extended reality", aka: ["xr", "virtual reality", "vr", "augmented reality", "ar", "mixed reality", "mr", "immersive"],
   a: "Extended reality (XR) covers virtual reality (VR, a fully digital world), augmented reality (AR, digital things over the real world, often through a phone) and mixed reality (MR, digital things that interact with the real world)."},

  {term: "Internet of Things", aka: ["iot", "smart devices", "connected devices", "sensors"],
   a: "The Internet of Things (IoT) is everyday objects with sensors and internet connections, such as smart meters, wearables and environmental sensors, that collect and share data."},

  {term: "Digital twin", aka: ["digital twins"],
   a: "A digital twin is a virtual model of a real object, place or system, kept up to date with real data, so you can monitor it and test changes safely before making them in the real world."},

  {term: "Data visualisation", aka: ["data visualization", "dataviz", "data viz", "charts", "graphs", "infographic"],
   a: "Data visualisation turns numbers into pictures, such as charts, maps and dashboards, so patterns are easier to see. Choose the chart for the job: bars to compare, lines for change over time.",
   links: [{page: "play", view: "tool-openviz-studio", label: "OpenViz Studio"}]},

  {term: "Māori data sovereignty", aka: ["maori data sovereignty", "data sovereignty", "indigenous data sovereignty", "te mana raraunga"],
   a: "Māori data sovereignty is about the rights and interests Māori have in data about Māori: how it is collected, owned and used. Te Mana Raraunga, the Māori Data Sovereignty Network, sets out principles for it.",
   links: [{page: "academic", view: "anatomy", label: "An example essay that uses it"}]},

  {term: "CARE principles", aka: ["care principles for indigenous data governance", "care framework"],
   a: "The CARE principles for Indigenous data governance are Collective benefit, Authority to control, Responsibility and Ethics. They put people and purpose at the centre of how Indigenous data is used."},

  {term: "Contextual Adaptation", aka: ["contextual adaptation"],
   a: "Contextual Adaptation is the thread running through the whole MTF. It connects theory and technology to your own setting: your profession, organisation, community, culture and place. You bring your context in, and adapt what you learn to it.",
   links: [{page: "about", view: "programme", label: "The MTF programme"}]},

  /* ---------- Research and reflection ---------- */
  {term: "Practice-based research", aka: ["practice based research", "practice-led research", "work-based research", "work based research"],
   a: "Practice-based research is research done through your own practice, where making, doing and changing something is part of how you find things out. In Part 3, your work-based research project uses this approach.",
   links: [{page: "about", view: "programme", label: "The MTF programme"}]},

  {term: "Action research", aka: ["action research cycle", "plan act observe reflect"],
   a: "Action research is a cycle of planning a change, acting on it, observing what happens and reflecting, then going again. It's often used by practitioners researching their own workplace."},

  {term: "Research question", aka: ["research questions", "inquiry question", "writing a research question"],
   a: "A research question is the focused question your research sets out to answer. A good one is clear, specific enough to answer with the time and resources you have, and open (not a yes or no question).",
   try: "Write your question three ways: very broad, very narrow and somewhere in between. The middle one is usually best.",
   links: [{page: "academic", view: "questions", label: "Research questions"}]},

  {term: "Ethics in research", aka: ["research ethics", "ethics approval", "informed consent", "consent"],
   a: "Research ethics is about protecting the people involved in your research: getting informed consent, keeping their information safe and private, and avoiding harm. Projects with participants usually need ethics approval before they start.",
   links: [{page: "resources", view: "policies", label: "Good practice guidelines"}]},

  {term: "Reflective practice", aka: ["reflection", "reflect", "reflecting", "critical reflection", "what so what now what", "gibbs"],
   a: "Reflective practice is thinking about your experience to learn from it and act differently next time. A simple model is What? (what happened), So what? (what it means, linked to theory) and Now what? (what you'll do next).",
   try: "After trying a tool, fill in a Studio Card: what you did, what you noticed and what you'd do next.",
   links: [{page: "portfolio", view: "reflection", label: "Reflective practice"}, {page: "play", view: "studio", label: "Studio Card"}, {page: "academic", view: "starters", label: "Reflective sentence starters"}]},

  {term: "Literature review", aka: ["lit review", "literature reviews", "reviewing the literature"],
   a: "A literature review brings together what research already says about a topic, evaluates it, and shows where the gaps are, so your own work builds on it.",
   try: "Build a synthesis matrix: sources down the side, themes across the top. Read down each column to find where sources agree, disagree and leave gaps.",
   links: [{page: "academic", view: "litreview", label: "Literature reviews"}, {page: "academic", view: "sources", label: "Finding sources"}]},

  {term: "Critical thinking", aka: ["thinking critically", "being critical", "critical analysis"],
   a: "Critical thinking means questioning ideas and evidence rather than accepting them: who says so, what's the evidence, what's missing, does it apply here, and so what? It doesn't mean being negative.",
   links: [{page: "academic", view: "back", label: "Back to study"}]}
];
