# Patch, the Futures PlayLab helper

Patch helps students find answers and the right page quickly. It comes in two forms, so the programme lead can choose one or use both:

- **The widget:** an "Ask Patch" button in the bottom-right corner of every PlayLab page. It opens a small chat panel.
- **The Ask Patch page** (`ask-patch/`): a full page with Patch, the chat and popular questions by topic. Embed it in Google Sites like the other pages.

Patch isn't an AI. It searches what's already on the site and replies with a short answer and links to where to go next. Everything runs in the student's browser: nothing they type is saved or sent anywhere.

## Being clear about what Patch is

Patch is not a generative AI chatbot or a large language model (LLM). It matches a question to text that's already on the site and doesn't write new answers. It isn't connected to the LMS and can't see anyone's student information (enrolment, submissions, grades or feedback). Students should never be led to think otherwise.

- **The disclaimer** is `disclaimer` in `PATCH_SETTINGS`. It shows under the chat on every page and on the Ask Patch page. The current wording is the one the programme team suggested: *"This assistant helps you find information available on the Futures PlayLab website. It is not a generative AI chatbot and does not have access to the LMS or your personal student information."*
- **The greeting** (`greeting`) says the same thing in Patch's voice. If you change it, keep the three points: it finds what's on this site, it isn't generative AI, and it can't see the LMS or student information.
- **When Patch can't help**, `fallback` sends students to the right place: the Futures PlayLab team for questions about the Futures PlayLab, the LMS or the teaching team for courses and assessments, and Who do I ask… for everything else.
- **Two written answers explain Patch itself:** "What can Patch help with?" (how it works, where answers come from, that it can get things wrong) and "Can Patch see the LMS?" (it can't see grades, submissions, enrolment or fees, and who to ask instead). Both are at the top of `PATCH_ANSWERS`.
- **When you write answers, small talk or teasers:** keep the jokes, but don't have Patch claim it knows everything, remembers other students' conversations, can check personal details, or can see the LMS. Write "I can help you find…", not "Ask me anything".

## Where Patch's answers come from

1. **Answers written for Patch**, in `patch/patch-answers.js` (`PATCH_ANSWERS`). These come first when they match.
2. **Concepts**, in `patch/patch-concepts.js` (`PATCH_CONCEPTS`): short explanations of ideas and methods taught in the MTF, such as prototyping, wireframes, brainstorming, mind mapping, design thinking, systems thinking, futures methods, emerging technologies and research approaches. Each has a "Try it" tip and links to the right tool or guide.
3. **The other PlayLab pages.** Patch reads these lists straight from the pages, so they stay up to date by themselves:
   - Resources: FAQs, guides, external resources, student resources, policies, laws and the AI prompting glossary
   - My Journey: every Gen's weekly pattern, the overview of assessments in each part, each week's focus and suggestions in My learning journey, Where can I find…, How do I…, Who do I ask… and the people
   - About: the team, the contact email, the courses, the three parts and the five pillars
   - Home: the meeting form link (`SETTINGS.meetingForm`) and the site map
   - Play: the tool categories and the tools (what each is, why it's there and its Try this suggestion)
   - Academic literacy: the glossary of academic terms
   - Home: the site map
   - Every page's sections
4. **What's On:** "What's in the tech news?" lists the latest three stories from `whats-on/data/news.json`. "What's on this week?" points to Slack for Futures PlayLab sessions, the LMS for course dates and academyEX events (there's no Futures PlayLab calendar any more).

### Gen weeks

Patch doesn't give dates or times: the LMS is the source of truth for those, and dates change. Instead it answers by week, from the week-level information in My Journey (`const GENS` in `student-journey/index.html`) and the part and week the student has chosen in My Journey:

| Ask | Patch gives |
|---|---|
| "When is Gen31's next full day?" | Which week the next full day is in (or all full-day weeks), and a pointer to the LMS for the date |
| "When is my next assessment due?" | The names of the assessments in the student's part, and a pointer to the LMS for briefs, criteria, due dates and submission. Patch never gives assessment details. |
| "When is the next session?" / "When is my next break?" / "When does Part 2 start?" | How the part works, and a pointer to the LMS for dates and times |
| "Gen31 handbook" | The Gen's handbook |
| "What's next?" | The next few full days from the student's chosen week, by week number, and the next part |

Patch knows a student's Gen if they name it ("Gen31", "gen 31") or have chosen it in My Journey. Otherwise it asks, with a button for each Gen, and remembers the answer for the rest of the visit.

When you add a new Gen to My Journey, Patch knows it straight away (or within 6 hours for students who've used Patch recently).

Patch remembers what it read for 6 hours, so a change to a page can take up to 6 hours to reach students who have already used Patch.

## Adding or changing an answer

1. Open `patch/patch-answers.js` on GitHub and click the pencil icon.
2. Find `window.PATCH_ANSWERS` and copy an existing answer, from its `{q:` to its closing `},`.
3. Change it:
   - `q`: ways a student might ask. The first is shown as the answer's title. More ways help Patch match.
   - `a`: the answer. Keep it to two or three sentences.
   - `links`: where to go next. For a PlayLab page, use `page` and `view`, for example `{page: "resources", view: "faqs", label: "FAQs"}`. The `view` is the name after `#` in the page's address. For any other link, use `url`.
4. Click **Commit changes**.

Keep the quote marks, commas and brackets. If Patch stops appearing after an edit, a missing comma or quote mark is the usual cause: open the file's **History** to undo it.

The page names for `page` are in `PATCH_PAGES`: `home`, `play`, `resources`, `whatson`, `community`, `journey`, `about`, `academic` and `ask`.

## Adding a concept

When students ask about something taught in class that Patch doesn't know, add it to `patch/patch-concepts.js`:

```js
  {term: "Wireframe", aka: ["wireframes", "wireframing", "mock-up"],
   a: "A wireframe is a simple black-and-white layout of a screen or page…",
   try: "Draw boxes for each part of your page on paper…",
   links: [{page: "resources", view: "tools", label: "Design tools"}]},
```

- `term`: the name. Patch answers "What is…?", "What does… mean?", "Explain…" and "How do I…?" for it automatically.
- `aka`: other names and spellings students use, including abbreviations (`"mvp"`, `"xr"`).
- `a`: two or three plain sentences. `try` (optional): a quick way to try it. `links` (optional): where to go next.

When Patch can't find a "What is…?" answer, it says the term isn't in its notes yet and offers a Google Scholar search for it, as well as the team. Those questions are good candidates for new concepts.

## Other settings (in `PATCH_SETTINGS`)

| Setting | What it does |
|---|---|
| `greeting` | What Patch says first |
| `links` | `"site"` (default): links open the page on the Google Site, and the link says which section to choose. `"pages"`: links open the page itself, straight to the right section, in a new tab outside the Google Site. On the page a student is already on, Patch always jumps straight to the section. |
| `fallback` | What Patch says, and where it sends students, when it can't find an answer |
| `showOn` | The pages that show the widget. Leave it empty to show it on every page. For example, `showOn: ["home", "resources"]`, or `showOn: ["none"]` to switch the widget off everywhere and use only the Ask Patch page. |

Also in `patch-answers.js`:

- `PATCH_PAGES`: each page's Google Sites address. Add the Academic literacy and Ask Patch addresses once they have Google Sites pages.
- `PATCH_SUGGESTIONS`: the questions shown as buttons when Patch opens.
- `PATCH_TOPICS`: the popular questions on the Ask Patch page.
- `PATCH_SYNONYMS`: words that mean the same thing to students, such as *referencing* and *citation*. When students use a word Patch doesn't recognise, add it to a group.
- `PATCH_SMALLTALK`: Patch's personality. Replies to hello, thanks, "how are you?", "what have you been up to?", jokes and more. Each group has a list of replies, and Patch picks one at random without repeating itself until it has used them all, so add as many as you like. The "up to" replies are little things Patch does around the site when it isn't helping, like watching the ants in the Formicarium. Patch only uses small talk for short messages: "Hi, how do I reference?" skips the greeting and answers the question.

## Patch's personality

Everything here is in `patch/patch-answers.js`.

- **Jokes** (in `PATCH_SMALLTALK`, the `joke` group) are told deadpan, like reporting a minor fault. A ` | ` in a joke is a pause: Patch stops, glances away, then delivers the rest. Sometimes Patch adds a dry line afterwards, from `jokeTags`. "Another one" or "one more" gets another joke (or more of whatever Patch just talked about).
- **Time of day:** greetings sometimes match the time in New Zealand: morning, afternoon, evening, late at night or the weekend (`timeGreetings`).
- **Names:** if a student says "my name is…" or "call me…", Patch uses their name in greetings for the rest of their visit to that page. It isn't saved anywhere.
- **"Where am I?"** lists the sections of the page the student is on, as links.
- **Poking:** tapping Patch's face gets a reply from `pokes`, and too many pokes gets `pokeLimit`.
- **When Patch can't help**, it starts with one of the `notFound` lines, and `unsure` when it has a few possible answers.
- **"Need a hand?"**: a small message appears next to the Ask Patch button once per visit, after `teaserDelay` seconds. Set `teaserDelay` to 0 to turn it off.
- **Page-aware suggestions:** when Patch opens, its first two suggested questions come from `PATCH_PAGE_SUGGESTIONS` for that page.

Patch never repeats a reply until it has used every reply in that group.

## Outfits

Patch dresses for the season by itself, and students can change its outfit.

- **Seasonal:** Christmas (1 to 30 December), New Year (31 December to 10 January), Easter (the week either side of Easter Sunday, worked out each year), Matariki (the week either side of the Matariki public holiday) and Halloween (24 to 31 October). Outside those dates Patch wears its everyday look.
- **Student choice:** the coat-hanger button in Patch's panel, or **Change Patch's outfit** on the Ask Patch page, opens the wardrobe: *Let Patch choose* (seasonal), *Everyday*, or any outfit. Students can also ask: "wear your Halloween outfit", "what are you wearing?", "take it off". The choice is remembered in their browser.
- In an outfit, Patch's face is part of the picture, so instead of blinking it changes pose each time it answers, bobs gently while idle and bounces while it talks. It keeps still for anyone with reduced motion on.
- Each outfit has its own greeting, such as "Mānawatia a Matariki!", and a line when a student puts it on.

The outfits are in `PATCH_OUTFITS` in `patch-answers.js`, and the Matariki holiday dates (to 2040) are in `PATCH_MATARIKI`. `outfits` in `PATCH_SETTINGS` can be `"on"`, `"season"` (seasonal only, no wardrobe) or `"off"`.

**Adding an outfit or a pose:** make a folder in `patch/images/outfits/`. Each pose needs two pictures: the full picture (`pose.webp`, about 380 pixels tall) and a square head-and-shoulders crop for the button (`pose-head.webp`, 160 × 160 pixels, with Patch's screen in the middle). Then add the outfit to `PATCH_OUTFITS` with its folder, poses and season.

## Testing a question

On any page with Patch, open the browser's console (F12) and type, for example:

```
PatchSearch("how do I reference")
```

It lists Patch's top matches with their scores. Patch answers when the top score is 4 or more; between 2 and 4 it offers the matches as suggestions.

## Adding Patch to a new page

Add this line before `</body>`, with the page's name from `PATCH_PAGES`:

```html
<script src="../patch/patch.js" data-page="resources" defer></script>
```

## Patch's pictures

The frames are in `patch/images/`, made from the Patch presenter pack at 320 × 320 pixels. Patch blinks and glances around while idle, moves its mouth while it answers, smiles when it finds something and tilts its head when it isn't sure. It stays still for anyone who has reduced motion turned on.


## What Patch reads from each page (December update)

As well as the lists above, Patch now reads:

- **About:** the written text under each heading (values, tohu, overview, contact), plus the PlayLab cycle.
- **Community:** the rooms, the Slack setup steps, and the form links in `SETTINGS.forms` (profile, gallery, shout-out, map pin) and the FrameVR link.
- **What's On:** the academyEX events link.
- **Home:** `SETTINGS.meetingForm`, for "book a meeting" questions.
- **Academic literacy:** instruction words (VERBS), sentence starters (STARTERS), the practice task and plan, and the draft checklist.

Change those settings on their own page and Patch picks the change up (within 6 hours, or straight away in a new browser).

### Search notes

- "IT" in capitals means IT help. Lowercase "it" is still ignored.
- "Part 3", "week 5", "Gen 31" and "pillar 2" are read as one word, so Part 3 questions don't match week 3.
- If you change what Patch reads, change `CACHE_KEY` in patch.js (it is now `patch-index-v4`) so everyone gets the new index.
