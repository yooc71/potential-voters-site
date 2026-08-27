# Google Sheets hookup

Use this if you want the form to write into a Google Sheet.

## 1) Create the sheet
- Create a new Google Sheet.
- Rename the first tab to `Leads`.

## 2) Add the Apps Script
- Open **Extensions → Apps Script**.
- Paste the code from `google-apps-script.gs`.

## 3) Deploy it
- Click **Deploy → New deployment**.
- Choose **Web app**.
- Set access to **Anyone**.
- Copy the Web App URL.

## 4) Connect the site
- Open `index.html`.
- Find this line:
  - `data-endpoint=""`
- Paste the Web App URL there.

## 5) Test
- Submit the form once.
- Check that a row appears in the `Leads` sheet.

If you want, I can patch the repo again once you send me the Web App URL.