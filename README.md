# JJCC Premarital Assessment Questionnaire

A responsive web questionnaire based on the supplied Premarital Assessment Questionnaire. It retains the source's section order, questions, and choices. The Word download starts from `template-readable.docx` and writes answers into its existing blank lines and checkboxes. Strengths, weaknesses, hobbies, joys, fears, stressors, partner qualities, expectations, and concerns are numbered in the web form and in the corresponding template lines. The PDF button generates and downloads a PDF directly in the browser, without opening the print dialog.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.

## Connect Google Sheets

1. Go to [script.google.com](https://script.google.com) and create a new Apps Script project.
2. Copy the contents of `apps-script/Code.gs` into `Code.gs`.
3. Run `setup()` once and approve the Google permissions. It creates a Google Sheet named **JJCC Premarital Questionnaire Responses**. Find its URL in the execution log.
4. Choose **Deploy → New deployment → Web app**. Set **Execute as** to **Me** and **Who has access** to **Anyone**, then deploy and copy the web app URL.
5. Paste that URL into `googleScriptUrl` in `config.js`.

Each submission creates one row. The full response is stored as JSON, with the submitted time, respondent name, and contact number in separate columns. Submission also generates a PDF, saves it in a Google Drive folder named **JJCC Premarital Questionnaire PDFs**, and adds an **Open PDF** link to the row. The folder is created automatically on the first submission. Apps Script access is required for browser submissions to reach the sheet and Drive.

After changing `Code.gs`, run `setupPdfFolder()` once in the Apps Script editor and approve its Google Drive access. Then update the existing Apps Script deployment (**Deploy → Manage deployments → Edit → New version → Deploy**) so the web app uses the Drive upload handler. Redeploy the website after changing `app.js` so the submit button creates and uploads the PDF.

## Notes

- The included Apps Script creates a new sheet under the Google account that deploys it.
- The web form runs without a build step. Bundled JSZip and pdf-lib libraries generate the Word and PDF downloads in the browser; responses are not sent to an external PDF service.
- Answers and the generated PDF are not transmitted until the respondent presses **Submit questionnaire**. After submission, the form answers remain visible on the page.
