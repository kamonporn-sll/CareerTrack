# CareerTrack — Job Application Tracker

A personal job-application tracking web app built with **Google Apps Script** and **Google Sheets**. CareerTrack helps organize applications, monitor progress, and keep follow-up information in one place.

> Portfolio project. The repository contains the application source code and setup documentation. It does not contain any personal job-search records or a connected Google Sheet.

## Features

### Dashboard
- Dashboard summary for total applications, interviews, pending results, and offers.
- Displays the 3 most recently applied jobs.
- Automatically sorts recent applications by application date.

### Applications Management
- View all saved job applications in one place.
- Application management (Create, Read, Update, Delete).
- Search by company or job title.
- Filter applications by status.
- View complete details of each application.

### Application Details
Track 17 fields for each application, including:
- Company and business description
- Job title
- Posted salary and expected salary
- Benefits
- Work location and arrangement
- Job posting URL and source
- Application date and status
- Follow-up date
- HR / contact person
- Interview date
- Application outcome
- Notes / preparation

### Other
- Responsive layout for desktop and smaller screens.
- Google Sheets used as the data store; Google Apps Script provides the web app and server-side operations.

## Tech Stack

- Google Apps Script — server-side logic and web app deployment
- Google Sheets — data storage
- HTML, CSS, and vanilla JavaScript — user interface
- Google Fonts — DM Sans and Noto Sans Thai

## Project Structure

```text
CareerTrack/
├── apps-script/
│   ├── Code.gs
│   └── Index.html
├── docs/
│   └── screenshots/
├── .gitignore
└── README.md

## Architecture

```text
User's browser
     |
     | Google Apps Script HTML Service
     v
Index.html (HTML / CSS / JavaScript)
     |
     | google.script.run
     v
Code.gs (Apps Script server functions)
     |
     | SpreadsheetApp
     v
Google Sheets — Applications worksheet
```

## Setup / Deployment

This project is designed to run as a **Google Apps Script Web App** connected to a Google Spreadsheet.

1. Create or open a Google Spreadsheet for your own application records.
2. Open **Extensions → Apps Script**.
3. Add the contents of `apps-script/Code.gs` to the Apps Script project's `Code.gs`.
4. Add an HTML file named **Index** and paste the contents of `apps-script/Index.html`.
5. Ensure the spreadsheet contains a worksheet named `Applications`. The expected columns are defined in `CONFIG.headers` in `Code.gs`.
6. Save the project.
7. Select **Deploy → New deployment → Web app**.
8. For a personal deployment, choose **Execute as: Me** and restrict access to **Only myself**.
9. Deploy, authorize the requested permissions, and open the generated Web App URL.

For subsequent code changes, use **Deploy → Manage deployments → Edit → New version → Deploy**.

### Important data note

The application code reads and writes rows in the `Applications` worksheet. The delete action permanently deletes the selected spreadsheet row. Use a test spreadsheet first and keep backups of important data.

## Application Fields

CareerTrack tracks these fields:

1. Company
2. Business description
3. Job title
4. Posted salary
5. Expected salary
6. Benefits
7. Work location
8. Work arrangement
9. Job posting URL
10. Job source
11. Application date
12. Application status
13. Follow-up date
14. HR / contact person
15. Interview date
16. Application outcome
17. Notes / preparation

## Privacy & Security

- This public repository is intended to contain source code and documentation only.
- Do **not** commit your personal Google Sheet, job application records, credentials, API keys, access tokens, or private deployment details.
- Keep your personal spreadsheet private and restrict your Apps Script Web App access appropriately.
- A public GitHub repository does not make your Google Sheet public, but anyone can inspect the code in this repository.
- Review every file before pushing changes.

## Screenshots

### Dashboard
![CareerTrack Dashboard](docs/screenshots/Screenshot_dashboardPage.png)

### Applications
![CareerTrack Applications](docs/screenshots/Screenshot_applicationPage.png)

### Add Application
![CareerTrack Add Application](docs/screenshots/Screenshot_Add_Appplication.png)

## Current Scope / Notes

- The app uses a Google Spreadsheet bound to the Apps Script project.
- This repository is not a standalone static website; GitHub Pages alone will not run the Apps Script backend.
- No automated test suite or CI workflow is included in this starter repository.

## Future Improvements

- Pagination and sorting for larger application lists
- More advanced filters and follow-up reminders
- Data validation and improved error states
- Automated tests for server-side functions
- Optional demo mode with synthetic data

---

**Built as a personal productivity and portfolio project.**
