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

Each submission creates one row. The full response is stored as JSON in the final column, with the submitted time, respondent name, and contact number in separate columns. Apps Script access is required for browser submissions to reach the sheet.

## Notes

- The included Apps Script creates a new sheet under the Google account that deploys it.
- The web form runs without a build step. Bundled JSZip and pdf-lib libraries generate the Word and PDF downloads in the browser; responses are not sent to an external PDF service.
- Answers are not stored in the browser or transmitted until the respondent presses **Submit questionnaire**.
