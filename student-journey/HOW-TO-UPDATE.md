# Updating My Journey

My Journey gives students an **overview of each week** of the programme: what the week covers, whether it has a full day, roughly where assessments fall, and what's coming up. Students choose their Gen, part and week themselves, and the page remembers it in their browser.

**My Journey has no dates, on purpose.** Dates change, and the LMS is the source of truth for every date and time: sessions, full days, workshops, breaks and assessment due dates. Students shouldn't have to check two places, so this page never competes with the LMS. When you update it:

- never add a date, a day of the week or a time
- don't say whether a day or session is onsite or online
- don't add assessment requirements, criteria or due dates: point to the LMS
- don't write as if a student has already submitted or completed an assessment

On GitHub, open `student-journey/index.html`, select the pencil icon, press Ctrl+F (Cmd+F on a Mac) and search for what you want to change (for example `const GENS`). Make your change, then select **Commit changes**. Keep the quote marks, commas and brackets: a missing comma is the usual reason a page goes blank. Open the file's **History** to undo a change.

## What's where

| What | Where in the file |
|---|---|
| Each Gen's weekly pattern and assessment milestones | `const GENS` |
| Part 3 assessment milestones (the same for every Gen) | `const P3_MILESTONES` |
| Part names, questions and number of weeks | `const PARTS_INFO` |
| Part 1 weekly themes | `const WEEKS` |
| The two Part 1 blocks | `const BLOCKS` |
| The Part 1 checklist | `const CHECKLIST` |
| Links (including the LMS) | `links` in `const CONFIG` |

## A Gen's weekly pattern

Each part of a Gen looks like this:

```js
    {n:1, fullDays:[1,7,15,20], dayNotes:{1:"Two full days"},
     assessments:[
      {wk:4, t:"Formative Assessment 1: EDT ‘Explainer’", kind:"formative"},
      {wk:15, t:"Formative Assessment 2: Applied Ethics – group case study", kind:"formative", note:"Includes group presentations."}]},
```

- `fullDays`: the week numbers that have a full day.
- `dayLabel` (optional): what to call them if not "Full day", for example `"Workshop"`.
- `dayNotes` (optional): extra words for one week's full day, for example `{1:"Two full days"}`.
- `sessions` (optional): how to describe the regular sessions if not "Weekly sessions", for example `"Two content sessions a week"`.
- `note` (optional): a message shown with that part.
- `assessments`: the assessment milestones (see below).

Weeks over the holidays aren't counted, so week numbers follow the handbook's teaching weeks.

## Assessment milestones

Each milestone says roughly when an assessment falls, never the date:

- `wk`: the handbook week the due date falls in, for example `4`. If the handbook gives two dates, use both: `wk:[4,6]`, and add a note telling students to check the LMS.
- `t`: the assessment's name, exactly as the handbook gives it.
- `kind`: `"formative"`, `"summative"` or `"presentation"` (pitches and presentations).
- `note` (optional), for example `"Includes a pitch of your idea."`

Students see these as "Around week 4", always next to a reminder that the LMS has the brief and the due date.

Part 3 has no week numbers, so every Gen uses `P3_MILESTONES`, which describes each milestone by stage ("About halfway through Part 3").

## Reviewing after a handbook update

Do this every time a Gen's handbook is finalised or changed, and at the start of each part.

1. **Open the handbook and My Journey side by side**, with My Journey set to that Gen (add `?gen=gen31` to the page's link).
2. **Full days:** check `fullDays` lists the right week numbers for each part.
3. **Assessment milestones:** for each assessment in the handbook, check:
   - the name matches `t` exactly
   - it's in the right part and has the right `kind`
   - `wk` is the handbook week its due date falls in
4. **Check the rest of the site:** the About page's **Learner journey** (assessment names for each part), the Part 1 checklist in `CHECKLIST` (keep it about learning, not submitting) and Patch's answers in `patch/patch-answers.js`. If an assessment's name changed, search the repo for the old name.
5. **If the handbook and the LMS disagree,** don't guess. Ask the programme team which is right, and leave the milestone out until it's confirmed.
6. **Record the check** in your commit message: the Gen and the handbook version, for example "Gen31: checked against handbook v2, 17 Dec 2026".

A date changing doesn't need an update here, because the page has no dates. Only update it if a week's pattern changes, for example a full day or an assessment moves to a different week.

## Add a new Gen

Copy a whole Gen, from its `{id:` to the `]},` that closes it, and paste it at the top of the list. Then change:

1. `id`, `name` and `intake`, for example `id:"gen32", name:"Gen32", intake:"March 2027"`.
2. `handbook`: the link to that Gen's student handbook (see below).
3. `fullDays` and `assessments` for each part, from the handbook.
4. Then do the full check in **Reviewing after a handbook update**.

## Student handbook link

Each Gen can have a link to its own student handbook. It shows under **Where can I find…** for students who have chosen that Gen. To add or change it, find the Gen and edit its `handbook:` line. Make sure the handbook is shared so students can open it.

## The LMS link

Every "check the LMS" pointer uses `lms` in `CONFIG.links`. Replace `"#"` with the LMS address so the **Open the LMS** buttons appear.

## Remove a finished Gen

Delete everything from the Gen's `{id:` to the `]},` that closes it.

## Link straight to a Gen

Add `?gen=gen31` to the end of the page's link. Students choose their part and week on the page.
