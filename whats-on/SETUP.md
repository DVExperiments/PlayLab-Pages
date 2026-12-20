# What's On: what it's for, and how it stays up to date

## What the page is for

What's On helps students keep up with **technology** and with **what's happening across academyEX**. It has three sections:

- **Overview:** what the page is for, the latest tech headlines, academyEX events, and a short **Looking for something else?** panel. The panel points to where other things live: course dates, sessions and full days are in the LMS, Futures PlayLab sessions and announcements are in Slack, and one-to-ones with Dylan are booked on the Home page.
- **Tech news:** a brief from The Verge, WIRED, MIT Technology Review and Ars Technica, updated every few hours.
- **academyEX events:** talks, briefings and meetups from academyex.com.

**What isn't here, on purpose.** The page doesn't list anything already kept in the LMS or Slack, so students only ever check one place:

- **No course dates, sessions or full days.** They're in the LMS.
- **No Futures PlayLab calendar.** Futures PlayLab sessions and announcements are shared in Slack.
- **No Book a meeting.** It's on the Home page.

Keep to this when adding anything. If something is already maintained in the LMS or Slack, link to it from the **Looking for something else?** panel instead of copying it here.

## Settings you might change

In `whats-on/index.html`, search for `const SETTINGS`:

- `aexEvents`: the academyEX events page.
- `lms`: the LMS address. Leave it as `""` until you have it: the "Course dates" card then shows without a link.
- `slack`: where "Open Slack" goes. A workspace address (for example `https://something.slack.com`) takes students straight there.
- `homePage`: the Home page, for "A one-to-one with Dylan".
- `techNewsFallback`: shown in Tech news until the news job has run for the first time.

## How the tech news stays up to date

A small scheduled job on GitHub ("GitHub Actions") runs every 3 hours. It reads the four news feeds and saves them to `whats-on/data/news.json`. The What's On page and the Home page's **In tech news** read that file. It's already set up: the job is `.github/workflows/update-whats-on.yml` and the script is `whats-on/tools/update-data.mjs`.

**To run it now:** in the repo, go to **Actions → Update What's On → Run workflow → Run workflow**. A green tick means it worked.

**To change the news sources**, edit `FEEDS` near the top of `whats-on/tools/update-data.mjs`. Each source needs a name and its RSS feed address.

**To update more or less often**, change the `cron` line in `.github/workflows/update-whats-on.yml`. `"23 */3 * * *"` means every 3 hours. `"23 */6 * * *"` would be every 6 hours.

**If you're setting this up in a new repo:**

1. In the repo, go to **Settings → Actions → General → Workflow permissions**, choose **Read and write permissions**, and click **Save**.
2. Run the job once, as above.

## Tidying up after the calendar was removed (once)

The job used to save the Futures PlayLab calendar too. It no longer does, but two leftovers may still be in the repo:

1. **`whats-on/data/events.json`**: open it on GitHub, select the **⋯** menu, then **Delete file**, then **Commit changes**. It held the calendar's events, and nothing reads it any more.
2. **The `CALENDAR_ICS_URL` secret**, if you added one: go to **Settings → Secrets and variables → Actions** and delete it.

## Embedding the page

Embed `https://dvexperiments.github.io/PlayLab-Pages/whats-on/` on the Google Site's What's On page (**Insert → Embed → By URL**), the same as the other pages.

## If something goes wrong

- **A red cross in the Actions tab:** click the failed run, then the **Fetch news** step, to see the message.
  - A news source failing: the page keeps showing that source's last saved stories. It usually fixes itself on the next run. If one keeps failing, its feed address may have changed.
  - "Permission denied" when saving: check the workflow permissions (step 1 above).
- **The job stopped running:** GitHub pauses scheduled jobs in repos with no activity for 60 days, and emails the repo owner. Go to **Actions → Update What's On** and select **Enable workflow**.
