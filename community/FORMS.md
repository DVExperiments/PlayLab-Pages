# Community page forms

There are four Google Forms behind the Community page. Students fill them in, the responses stay private, and the Futures PlayLab team chooses what goes on the page.

| Form | Feeds | Status |
|---|---|---|
| 1. Join the Lounge (profile) | The Lounge, Recently joined | Made and connected. **Update its questions (see below)** |
| 2. Send a shout-out | Shout-outs in the Foyer | Made and connected |
| 3. Map Wall pin | The Map Wall | Made and connected. Two small changes suggested |
| 4. Gallery submission | The Gallery | Made and connected. Check against the list below |

Keep the question wording close to what's shown here. The entry helper (`community/add.html`) recognises these questions when you paste rows from the responses sheet, so it can fill everything in for you.

**Settings for every form**
- **Settings → Responses → Collect email addresses: Off** (unless your form needs sign-in for file uploads, see below).
- Keep each responses sheet **private**. Don't use Publish to web.
- After making a form, click **Send → link icon**, copy the link and paste it into `SETTINGS → forms` in `community/index.html` (see HOW-TO-UPDATE.md). Its buttons on the page then switch on.

---

## 1. Join the Lounge (profile)

**Form title:** Join the Lounge
**Description:** The Lounge is where people in the Master of Technological Futures find each other for collaboration and feedback. Share your areas of expertise so others know what you could help with, and what you're hoping to get from the community. We only ask for what's needed: your first name, no location and no photo. The Futures PlayLab team checks every profile before it appears.

**Update the form to match this list.** It asks for less personal information than before (no last name, location or photo), and adds areas of expertise and what students hope to gain.

| # | Question | Type | Required | Options / help text |
|---|---|---|---|---|
| 1 | First name | Short answer | Yes | |
| 2 | Are you a... | Multiple choice | Yes | Current student · Alumni · Future student · Staff |
| 3 | Which Gen are you in? | Short answer | No | Help text: "For example Gen31. Staff can leave this blank" |
| 4 | Your areas of expertise | Checkboxes | Yes | Education and training · Health and wellbeing · Business and leadership · Government and public sector · Technology and data · Design and creative industries · Engineering and construction · Environment and sustainability · Community and not-for-profit · Research and academia · Other. Help text: "The areas you work in or know well. Choose up to three". Response validation: Select at most 3 |
| 5 | What do you do? | Short answer | No | Help text: "Your role or field, e.g. Nurse educator. No need to name your employer" |
| 6 | Ask me about | Short answer | No | Help text: "Something you could help others with" |
| 7 | Interests | Short answer | No | Help text: "A few words, separated by commas" |
| 8 | What do you hope to gain from the community? | Paragraph | No | Help text: "For example: feedback on my project, people to collaborate with, or a chance to share what I know" |
| 9 | Portfolio or LinkedIn link | Short answer | No | Response validation: Text → URL |
| 10 | I'm happy for this profile to appear on the Futures PlayLab Community page | Checkboxes | Yes | One option: "Yes, I agree" |

**Delete these old questions:** Last name, Town or city you live in, Country you live in, Where are you from?, Photo, and Show me on the Map Wall?. The Map Wall has its own form (form 3).

**Keep the area options the same as `expertise` in `SETTINGS`** in `community/index.html`, with no commas inside an option (Google Forms separates the answers with commas).

---

## 2. Send a shout-out

**Form title:** Send a shout-out
**Description:** Celebrate someone in the MTF community: a finished project, a helping hand, a win. Shout-outs appear in the Foyer of the Community page after the Futures PlayLab team has checked them.

| # | Question | Type | Required | Options / help text |
|---|---|---|---|---|
| 1 | Your shout-out message | Paragraph | Yes | Help text: "Keep it to a sentence or two" |
| 2 | From | Short answer | No | Help text: "Your name, or leave blank to stay anonymous" |

---

## 3. Map Wall pin (already made)

Your current questions work with the page and the helper:
- First name
- Are you a... (Student, Staff)
- Where do you currently live (Town or City)
- Where are you from?

**Suggested changes**
1. **Add "Country you live in"** (short answer, required) after the town question. Without it, pins can only be placed for towns the map already knows, so you'd have to fill in countries by hand.
2. **Add a consent checkbox** at the end: "I'm happy for my pin to appear on the Futures PlayLab Community page" (required, one option "Yes, I agree"). The helper skips rows where it isn't ticked.

Optional extras: add "Alumni" and "Future student" to "Are you a...", add help text to First name ("Optional: leave blank to add an unnamed pin") and make it not required.

---

## 4. Gallery submission (already made)

**Add the limit to the form's description:** "You can send up to five pieces across the whole programme, so choose the work you're proudest of." The page says the same. (The limit is `galleryLimit` in `SETTINGS`. Google Forms can't count submissions per person, so the entry helper warns you if anyone sends more.)

Check your form has these questions (the wording can vary a little):

| # | Question | Type | Required | Options / help text |
|---|---|---|---|---|
| 1 | Your name | Short answer | Yes | Help text: "For group work, list everyone" |
| 2 | Title of your work | Short answer | Yes | |
| 3 | Which Gen are you in? | Short answer | Yes | |
| 4 | Is this project work or a community moment? | Multiple choice | Yes | Project work · Community moment |
| 5 | Course or assessment | Short answer | No | Help text: "For example Disruption Report" |
| 6 | Tell us about it | Paragraph | Yes | Help text: "One or two sentences for the caption" |
| 7 | Upload your image | File upload | Yes | 1 file, images only, max 10MB |
| 8 | Link to the full piece | Short answer | No | Help text: "A video, website or file link, if you have one" |
| 9 | I agree to this work being shown on the Futures PlayLab Community page | Checkboxes | Yes | One option: "Yes, I agree. Everyone who made it, or appears in it, is happy for it to be shared" |
