# Updating My Journey

My Journey gives students an **overview of each week** of the programme: what the week covers, whether it has a full day, some useful next steps and where to find help, plus an overview of the assessments in each part. Students choose their Gen and part themselves (they know which part they're in), and their week if they want to. The page remembers it in their browser. There's no automatic week tracking.

**My Journey has no dates, on purpose.** Dates change, and the LMS is the source of truth for every date and time: sessions, full days, workshops, breaks and assessment due dates. Students shouldn't have to check two places, so this page never competes with the LMS. When you update it:

- never add a date, a day of the week or a time
- don't say whether a day or session is onsite or online
- don't add assessment details (briefs, marking criteria, due dates, weeks or submission): all assessment information is in the LMS
- don't write as if a student has already submitted or completed an assessment
- don't judge progress: no "on track", "behind", "should have", percentages or scores. Suggestions say what a student "might" do

On GitHub, open `student-journey/index.html`, select the pencil icon, press Ctrl+F (Cmd+F on a Mac) and search for what you want to change (for example `const GENS`). Make your change, then select **Commit changes**. Keep the quote marks, commas and brackets: a missing comma is the usual reason a page goes blank. Open the file's **History** to undo a change.

## What's where

| What | Where in the file |
|---|---|
| Each Gen's weekly pattern (full days) | `const GENS` |
| The overview of assessments in each part (the same for every Gen) | `const PART_ASSESSMENTS` |
| Part names, questions and number of weeks | `const PARTS_INFO` |
| Part 1 weekly themes | `const WEEKS` |
| Each part's ongoing activities, each week's suggestions and Part 2's weekly focuses | `const JOURNEY` |
| The links used in "Where to find it" | `const RESOURCES` |
| The two Part 1 blocks | `const BLOCKS` |
| Links (including the LMS) | `links` in `const CONFIG` |

## A Gen's weekly pattern

Each part of a Gen looks like this:

```js
    {n:1, fullDays:[1,7,15,20], dayNotes:{1:"Two full days"},
    {n:2, fullDays:[1,5,12]},
```

- `fullDays`: the week numbers that have a full day.
- `dayLabel` (optional): what to call them if not "Full day", for example `"Workshop"`.
- `dayNotes` (optional): extra words for one week's full day, for example `{1:"Two full days"}`.
- `sessions` (optional): how to describe the regular sessions if not "Weekly sessions", for example `"Two content sessions a week"`.
- `note` (optional): a message shown with that part.

Weeks over the holidays aren't counted, so week numbers follow the handbook's teaching weeks.

## Assessments: an overview only

All assessment information is in the LMS, and students know to look there. My Journey only lists which assessments are in each part, in `const PART_ASSESSMENTS`:

```js
  1:[{t:"EDT ‘Explainer’", kind:"formative"},
     {t:"Applied Ethics group case study", kind:"formative", note:"Includes group presentations."}],
```

- `t`: the assessment's name, exactly as the handbook gives it.
- `kind`: `"formative"` or `"summative"`.
- `note` (optional): a few words on what it involves, for example `"Includes a pitch of your idea."`

Don't add briefs, marking criteria, due dates, weeks or submission details. Every list on the page says those are in the LMS.

## My learning journey: suggestions for each week

**My learning journey** shows each part's ongoing activities at the top, then each week (or, in Part 3, each stage) with its focus, a few suggestions and where to find help. It all comes from `const JOURNEY`:

```js
  1:{
    intro:"Part 1 moves from …",
    ongoing:{do:["Add work, reflections and feedback to your Digital Portfolio as you go…"], find:["lms","p:portfolio"]},
    weeks:[
      {do:["Get to know your cohort and the teaching team.", "…"], find:["brief","pillars"]},
      …one entry per week, in order…
    ]},
```

- `ongoing`: things worth doing every week of the part. These show at the top.
- `weeks`: one entry per week, in order (20 for Part 1, 12 for Part 2). Part 1's titles and focuses come from `WEEKS`. Part 2's are in each entry as `t` (title) and `d` (focus).
- `stages`: Part 3 only, because it has no weeks.
- `do`: two or three suggestions for that week.
- `find`: where to find help, using the names in `const RESOURCES` (for example `"lms"`, `"brief"`, `"m:systems"`, `"a:litreview"`, `"p:pitching"`). To add a new place, add a line to `RESOURCES` with a label and a link.

When you write or change a suggestion:

- **Make it right for its week.** For assessments, suggest finding the brief in the LMS early (for example, the EDT ‘Explainer’ brief in week 1), and don't mention when anything is due.
- **Make it a suggestion,** not a requirement or a judgement: "Try mapping your system", not "You should have mapped your system".
- **Don't add dates, due dates or assessment requirements.** Point to the LMS ("brief").
- **Part 2's weekly focuses are the Futures PlayLab's suggestions** for how a proposal comes together, not the session content. If the programme team confirms a different order, update them to match.

Students can tick suggestions. Ticks are saved in their browser only, and are never counted or scored.

## Reviewing after a handbook update

Do this every time a Gen's handbook is finalised or changed, and at the start of each part.

1. **Open the handbook and My Journey side by side**, with My Journey set to that Gen (add `?gen=gen31` to the page's link).
2. **Full days:** check `fullDays` lists the right week numbers for each part.
3. **Assessments:** check each name in `PART_ASSESSMENTS` matches the handbook exactly, and is in the right part with the right `kind`.
4. **Check the rest of the site:** the About page's **Learner journey** (assessment names for each part), the suggestions in `JOURNEY` (do the "find the brief" suggestions still come early enough?) and Patch's answers in `patch/patch-answers.js`. If an assessment's name changed, search the repo for the old name.
5. **If the handbook and the LMS disagree,** don't guess. Ask the programme team which is right.
6. **Record the check** in your commit message: the Gen and the handbook version, for example "Gen31: checked against handbook v2, 17 Dec 2026".

A date changing doesn't need an update here, because the page has no dates. Only update it if a week's pattern changes, for example a full day moves to a different week.

## Add a new Gen

Copy a whole Gen, from its `{id:` to the `]},` that closes it, and paste it at the top of the list. Then change:

1. `id`, `name` and `intake`, for example `id:"gen32", name:"Gen32", intake:"March 2027"`.
2. `handbook`: the link to that Gen's student handbook (see below).
3. `fullDays` for each part, from the handbook.
4. Then do the full check in **Reviewing after a handbook update**.

## Student handbook link

Each Gen can have a link to its own student handbook. It shows under **Where can I find…** for students who have chosen that Gen. To add or change it, find the Gen and edit its `handbook:` line. Share the handbook with **Anyone with the link**: students use their own email addresses, not academyEX accounts.

## LMS links

Point students to the right place in the LMS, not just its home page:

- **Course pages:** find `const LMS_COURSES` and paste each course's LMS page next to its code (for example `MTFC8001: "https://…"`). Each week's "Where to find it" then links straight to the course pages for that part, and **Where can I find…** lists every course page.
- **LMS home:** `lms` in `CONFIG.links`. It's only used where no course page is set.

Leave any you don't have as `""`: the links show as plain labels until they're filled in.

## Remove a finished Gen

Delete everything from the Gen's `{id:` to the `]},` that closes it.

## Link straight to a Gen

Add `?gen=gen31` to the end of the page's link. Students choose their part (and, if they want, their week) on the page.
