# Architecture Notes

## Frontend
`apps-script/Index.html` contains the user interface, styles, and browser-side JavaScript. It calls server-side Apps Script functions using `google.script.run`.

## Backend
`apps-script/Code.gs` exposes:
- `doGet()` — serves the HTML app.
- `getInitialData()` — reads application records and dropdown options.
- `saveApplication(payload)` — creates or updates an application row.
- `deleteApplication(rowNumber)` — deletes a selected row.

## Data
The app expects a Google Sheets worksheet named `Applications`. The column order is defined in `CONFIG.headers`. The script creates the worksheet and headers if the worksheet is missing or empty; it does not clear an existing worksheet.

## Deployment
Deploy through Google Apps Script as a Web App. GitHub is used for source control and portfolio presentation; it does not host the Apps Script backend.
