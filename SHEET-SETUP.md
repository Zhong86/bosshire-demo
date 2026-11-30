# Running Project Passports from a Google Sheet

Staff add and edit passports in a Google Sheet. The website reads the sheet and builds the
passport pages in the normal Green Cold design. Visitors never see the sheet.

## 1. Create the sheet

1. In Google Sheets: **File → Import → Upload** `data/passports.csv`, choose **Replace
   spreadsheet**. Rename the tab to **Drafts**. It now holds the current 6 passports.
2. Make the yes/no columns easy to fill (optional but recommended):
   - Select the **Approved** and **Example** columns → **Insert → Checkbox**.
   - **Status** → dropdown `Completed, In progress`. Only **Completed** rows are published:
     passports are for finished projects only.
   - **Sector** → dropdown `Data Centres, Pharmaceutical Manufacturing, Food Manufacturing,
     Electronics & Industrial`. Close variants ("Data Centre", "Food") are recognised; rows
     with any other sector are not published.
   - **Disclosure** → dropdown `L0, L1, L2`. **Diagram** → dropdown `chw, cleanroom, coldroom`.
3. Share the sheet only with staff. Drafts stay private.

## 2. Add the published "Website" tab

1. Add a tab named **Website**. In cell **A1** paste:

   ```
   =FILTER(Drafts!A:AF, (Drafts!AF:AF=TRUE) + (ROW(Drafts!AF:AF)=1))
   ```

   It copies the header row and every row whose **Approved** box (column AF) is ticked. Columns
   AG–AH (Approved by / Approved date) stay in Drafts only.
2. **File → Share → Publish to web** → choose the **Website** tab (not "Entire document") and
   **Comma-separated values (.csv)** → **Publish**. Copy the link.

Only approved rows ever leave Google. The website checks the Approved column again, so even a
mistakenly published Drafts tab would not show unapproved rows.

## 3. Connect the website (Vercel)

In the Vercel project: **Settings → Environment Variables**, add:

| Name | Value |
|---|---|
| `PASSPORTS_CSV_URL` | the published CSV link from step 2 |
| `REVALIDATE_SECRET` | any long random text (used by the "Publish now" button) |

Redeploy once. From then on the site picks up sheet changes by itself within an hour, and new
passports get their page (`/credentials/<id>/`) on first visit.

## 4. Optional: a "Publish now" button

In the sheet: **Extensions → Apps Script**, paste this, fill in the two values, save, then
reload the sheet. A **Website → Publish now** menu appears.

```js
const SITE = "https://www.green-cold.co.id";      // your live site
const SECRET = "same text as REVALIDATE_SECRET";

function onOpen() {
  SpreadsheetApp.getUi().createMenu("Website").addItem("Publish now", "publishNow").addToUi();
}

function publishNow() {
  const res = UrlFetchApp.fetch(SITE + "/api/revalidate/", {
    method: "post",
    headers: { "x-revalidate-secret": SECRET },
    muteHttpExceptions: true,
  });
  SpreadsheetApp.getUi().alert(res.getResponseCode() === 200 ? "Website updated." : "Update failed: " + res.getContentText());
}
```

Google's published CSV itself can lag a few minutes behind edits, so wait a moment after
editing before pressing the button.

## Columns

| Column | Shown as | Notes |
|---|---|---|
| Passport ID | `/credentials/dc-04/`, "Entry #DC-04" | Letters, digits and dashes. **Never change it once shared**: it is the permanent link. |
| Title, Summary | Page heading, library card | |
| Sector, Sector text, Sector tags | Sector field | Sector must be one of the four sectors. Tags are comma-separated |
| Capacity text | System Capacity sentence | |
| Capacity value / unit / label (and "2") | Up to two big number boxes | Blank value shows "TBC" |
| Capacity tags | Tags under the numbers | Comma-separated |
| Schedule text | Schedule sentence | |
| Duration, Duration unit, Start label, End label, Schedule note | Duration bar | Duration must be a whole number; blank shows "to be confirmed" |
| Status | Row goes live only when `Completed` | Passports are for finished projects only |
| Completion date | "Completed …" on the passport and its schedule bar | e.g. `March 2025` |
| Client | Client row of the Media & Confidentiality table (rows left blank are not shown) | **Fill only when the client may be named (Disclosure L2). Leave blank otherwise: the published tab is public.** The site also hides it on L0/L1 rows |
| Location | Location row | Region or city the client allows, e.g. `Greater Jakarta` |
| Site photos | Photos under the Media & Confidentiality table | Comma-separated image links (photos the client has approved in writing) |
| Sign-off item, Sign-off status | Sign-off document row | e.g. `Handover sign-off` / `Redacted copy on pre-qualification` |
| Diagram | Generic diagram picture under the table | `chw`, `cleanroom`, `coldroom`, or a full image link |
| Disclosure | Disclosure level row, and the L0 / L1 / L2 tag | |
| Keywords | Search only | |
| Example | Warning banner, hidden from search engines and sitemap | Tick for example/template rows |
| Approved | Row goes live only when ticked | The confidentiality sign-off |
| Approved by, Approved date | Not shown | Kept in Drafts as the sign-off record |

Rows without an ID or Title, with a duplicate ID, outside the four sectors, not Completed, or not approved are skipped. If the sheet
cannot be reached, the site keeps showing the last version it read.
