# The people list (people.csv)

`people.csv` in this folder is the master list for **the Lounge**. Each person is one row. The page reads it every time someone opens it, so you never need to edit `index.html` to add, change or remove people.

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
| First name | Required. First name only. Rows without a name are skipped |
| Are you a... | `Current student`, `Alumni`, `Future student` or `Staff` |
| Which Gen are you in? | e.g. `Gen31`. Staff can leave it blank |
| Your areas of expertise | One or more areas from the list in `SETTINGS.expertise` (the same as the form's checkboxes), separated by commas, inside double quotes, e.g. `"Education and training, Technology and data"`. Anything not in the list shows as its own area |
| What do you do? | Optional. Their role or field, e.g. `Nurse educator`. No need for an employer |
| Ask me about | One short line |
| Interests | Separate with commas |
| What do you hope to gain from the community? | One or two sentences |
| Portfolio or LinkedIn link | Optional, full link starting `https://` |
| Show on page | `TRUE` or `FALSE`. Set to FALSE (or untick, if you use checkboxes in Google Sheets) to hide someone without deleting their row. Blank counts as TRUE |

**Less personal information.** Profiles no longer ask for a last name, a location or a photo. If an older sheet still has `Last name`, `Town or city you live in`, `Country you live in`, `Where are you from?`, `Photo` or `Show me on the Map Wall?` columns, the page still reads them (people with a town appear on the Map Wall), but you can delete those columns. The Map Wall has its own form.

Rows whose first name starts with "EXAMPLE" are always skipped.

## Sample people

While `people.csv` has no rows and `showSamples` is `true` in `index.html`, the Lounge shows made-up sample people. As soon as you add a row, only your real list shows.

## Privacy

`people.csv` is public: anyone who visits the GitHub repository or the page can see it. Only add people who have agreed to appear on the Community page (ticked the consent box on the form). Don't add email addresses, phone numbers or private notes; keep those in your private form responses sheet.
