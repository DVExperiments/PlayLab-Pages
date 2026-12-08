# The people list (people.csv)

`people.csv` in this folder is the master list for **the Lounge** and **the Map Wall**. Each person is one row. The page reads it every time someone opens it, so you never need to edit `index.html` to add, change or remove people.

`people-template.csv` is a copy with one example row, for reference or for starting a fresh sheet.

## Updating the list

**Option A: keep it in Google Sheets or Excel (best for lots of changes)**
1. The first time, open `people.csv` on GitHub, click **Download raw file**, and open it in Excel, or in Google Sheets with **File → Import → Upload → Replace spreadsheet**. Keep this sheet as your working copy.
2. Make your changes in the sheet.
3. Save it as CSV: in Google Sheets **File → Download → Comma-separated values (.csv)**; in Excel **File → Save As → CSV UTF-8**.
4. Rename the file to exactly `people.csv`.
5. On GitHub, open the `community` folder, click **Add file → Upload files**, drop the file in and click **Commit changes**. It replaces the old one.

**Option B: edit on GitHub (quick fixes)**
1. Open `people.csv` and click the pencil icon.
2. Each line is one person, with commas between the columns. Put any answer that has a comma in it inside double quotes, e.g. `"games, design, kai"`.
3. Click **Commit changes**.

Changes appear within a couple of minutes. Refresh the Google Site with Ctrl+Shift+R (Cmd+Shift+R on a Mac) if you don't see them.

## Columns

Keep the heading row exactly as it is. The page finds each column by its heading, so the order doesn't matter, but the wording does.

| Heading | What to put |
|---|---|
| First name | Required. Rows without a name are skipped |
| Last name | Optional |
| Are you a... | `Current student`, `Alumni`, `Future student` or `Staff` |
| Which Gen are you in? | e.g. `Gen31`. Staff can leave it blank |
| Town or city you live in | e.g. `Rotorua` |
| Country you live in | e.g. `New Zealand`. Fill this in so their map pin lands in the right place |
| Where are you from? | Optional second pin, e.g. `Samoa` or `Apia, Samoa` |
| What do you do? | Profession or context |
| Interests | Separate with commas |
| Ask me about | One short line |
| Portfolio or LinkedIn link | Optional, full link starting `https://` |
| Photo | A file name in the `community/people` folder (e.g. `aroha-tane.jpg`), or a Google Drive link to a photo shared as "Anyone with the link". Blank shows their initials |
| Show me on the Map Wall? | `Yes` or `No`. Blank counts as Yes |
| Show on page | `TRUE` or `FALSE`. Set to FALSE (or untick, if you use checkboxes in Google Sheets) to hide someone without deleting their row. Blank counts as TRUE |

Rows whose first name starts with "EXAMPLE" are always skipped.

## Photos

- **In the repo (most reliable):** resize to about 600px wide, upload to `community/people` with a simple name with no spaces, e.g. `aroha-tane.jpg`, and put that name in the Photo column.
- **From Google Drive:** set the photo's sharing to "Anyone with the link", copy the link and paste it in the Photo column. If your organisation blocks public Drive links, the profile shows initials instead.

## Sample people

While `people.csv` has no rows and `showSamples` is `true` in `index.html`, the Lounge shows made-up sample people. As soon as you add a row, only your real list shows.

## Privacy

`people.csv` is public: anyone who visits the GitHub repository or the page can see it. Only add people who have agreed to appear on the Community page (ticked the consent box on the form). Don't add email addresses, phone numbers or private notes; keep those in your private form responses sheet.
