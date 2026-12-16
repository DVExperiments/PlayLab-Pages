# Updating My Journey: Gens and key dates

Every Gen's dates are in `const GENS` near the bottom of `student-journey/index.html`. The page uses them to work out, from today's date, which part and week each student is in, what's on this week, and what's coming up next.

The dates must match the student handbook. If they're different, the handbook is right: fix the date here.

**My Journey is a planning guide, not the official source.** The LMS is the official source for assessment requirements and due dates. So My Journey:

- never shows an assessment due date or time, only roughly which week (or, in Part 3, which stage) each assessment falls in
- doesn't say whether a day or session is onsite or online (the handbook covers that)
- never assumes a student has submitted or completed an assessment

On GitHub, open the file, select the pencil icon, press Ctrl+F (Cmd+F on a Mac) and search for `const GENS`. Make your change, then select **Commit changes**. Keep the quote marks, commas and brackets: a missing comma is the usual reason a page goes blank. Open the file's **History** to undo a change.

## Change a date

Find the Gen (e.g. `id:"gen31"`), then the part (`n:1`, `n:2` or `n:3`), then the date. All dates are written `"YYYY-MM-DD"`, for example `"2027-01-22"`.

- **Full days and Part 3 workshops** are in `days`. Call them "Full day" (or "Workshop"), not "Onsite day" or "Full day online". Part 3 workshops have `kind:"workshop"`.
- **Weekly sessions** are in `sessions`: `when` is what students see (e.g. "Thursdays, 3:30–5:30pm") and `dates` lists every session.
- **Study breaks and Christmas breaks** are in `breaks` at the top of each Gen: `["Study break", first day, last day]`.
- Add `note:"..."` to anything to show a short message under it, for example "On a Thursday because Friday is a public holiday."

Only put things students should see. Internal notes (handbook issues to fix, LMS setup, who to tell) shouldn't go in this file, because it's public.

## Assessment milestones

Assessments are in `assessments`, with **no dates**. Each one says roughly when it falls:

```js
     assessments:[
      {wk:4, t:"Formative Assessment 1: EDT ‘Explainer’", kind:"formative"},
      {wk:15, t:"Formative Assessment 2: Applied Ethics – group case study", kind:"formative", note:"Includes group presentations."},
      {wk:12, t:"Research proposal presentations", kind:"presentation"}],
```

- `wk` (Parts 1 and 2): the handbook week the due date falls in. Work it out from the handbook's due date and the week numbers My Journey shows for that Gen (open the page with `?gen=gen31` and select **Where am I now?**). If the handbook gives two dates, use both: `wk:[4,6]`, and add a note telling students to check the LMS.
- `when` (Part 3, which has no week numbers): a phrase such as `"About halfway through Part 3"` or `"Near the end of Part 3"`.
- `t`: the assessment's name exactly as the handbook gives it.
- `kind`: `"formative"`, `"summative"` or `"presentation"` (pitches and presentations).
- `note`: optional, e.g. `"Includes a pitch of your idea."`

Students see these as "Around week 4", always next to a reminder that the LMS has the briefs and official due dates. Don't add due dates, times or marking details: put a pointer to the LMS instead.

## Reviewing after a handbook update

Do this every time a Gen's handbook is finalised or changed, and at the start of each part.

1. **Open the handbook and My Journey side by side**, with My Journey set to that Gen (`?gen=gen31`).
2. **Full days, sessions and breaks:** check every date in `days`, `sessions` and `breaks` against the handbook's schedule. Fix anything different.
3. **Assessment milestones:** for each assessment in the handbook, check:
   - the name matches `t` exactly
   - it's in the right part and `kind`
   - the week: find the handbook's due date, see which week My Journey puts that date in, and check `wk` matches. In Part 3, check the `when` phrase still fits.
4. **Look for anything that's now wrong elsewhere:** the About page's **Learner journey** (assessment names per part), the Part 1 checklist in `CHECKLIST` (keep it about learning, not submitting) and Patch's answers in `patch/patch-answers.js`. Search the repo for the old assessment name if one changed.
5. **If the handbook and the LMS disagree,** don't guess. Ask the programme team which is right, and leave the milestone out until it's confirmed.
6. **Record the check:** in your commit message, write which Gen and handbook version you checked, e.g. "Gen31: checked against handbook v2, 17 Dec 2026".

## Week numbers

The page counts weeks from each part's first day. Weeks with no sessions over the holidays aren't counted, so the numbers match the handbook. To help it, give full days the week the handbook lists with `wk:` (e.g. `wk:15`). If a handbook week label doesn't match the dates, the page goes with the dates.

Part 3 has no week numbers, because it's workshops only.

## Part 3: full and part time

Part 3 has `endFT` (20 weeks) and `endPT` (40 weeks). Mark workshops that are only for one group with `mode:"ft"` or `mode:"pt"`. Students choose full or part time at the top of the page once they reach Part 3, and then see only their workshops. Part 3 assessment milestones use `when` phrases that work for both, so they don't need a `mode`.

## Add a new Gen

Copy a whole Gen, from its `{id:` to the `]},` that closes it, and paste it at the top of the list. Then change:

1. `id`, `name` and `intake`, e.g. `id:"gen32", name:"Gen32", intake:"March 2027"`.
2. `handbook`: the link to that Gen's student handbook (see below).
3. `breaks`.
4. Every date in each part, and the `assessments` weeks (see **Assessment milestones**).
5. Then do the full check in **Reviewing after a handbook update**.

If Part 2 or 3 dates aren't confirmed yet, delete that part. The page shows what it has.

## Student handbook link

Each Gen can have a link to its own student handbook. Students who have chosen that Gen see it in three places: under **Coming up** on the dashboard, as an **Open the handbook** button on **Key dates**, and under **Where can I find…**.

To add or change it, find the Gen (e.g. search for `id:"gen31"`) and edit the line under it:

```js
   handbook:"https://docs.google.com/presentation/d/.../edit",
```

Make sure the handbook is shared so students can open it (in Google Slides: **Share → General access →** academyEX, or anyone with the link). If a Gen has no `handbook` line, the links simply don't show for that Gen.

## Remove a finished Gen

Delete everything from the Gen's `{id:` to the `]},` that closes it.

## Link straight to a Gen

Add `?gen=gen31` to the end of the page's link. Students only need to choose their Gen once; it's remembered in their browser.
