# Lab Companion

Computer lessons for school computer labs, with an AI helper that runs on the
computer itself. Built for solar-powered school labs in Haiti, where the
internet comes and goes.

Learners work through 17 short lessons in English or French, in three groups:

- **Computer basics** (9 lessons): meeting the computer, caring for a solar
  lab, mouse, keyboard and accents, files, writing a document, the web, staying
  safe online, and using AI wisely.
- **Office tools** (4 lessons): what an office suite is, documents (Writer and
  Word), spreadsheets (Calc and Excel) and presentations (Impress and
  PowerPoint). The lessons teach LibreOffice first, because it is free, works
  offline and can be copied to every computer in the lab, and they say where
  Microsoft Office is the same.
- **Computer science** (4 lessons): how computers think, variables and data, a
  first program, and finding and fixing bugs.

Each lesson has key words, a hands-on activity and a quiz. Mouse and typing
practice work with no AI at all.

## The Workshop

The Workshop is where learners make their own work, with the AI helper beside
them. The helper coaches (checks, explains, gives hints) and the learner does
the work.

| Tool | What learners do | What the helper does |
| --- | --- | --- |
| Writing | Write a document with titles, lists, bold and alignment | Checks spelling, says what to improve, gives ideas to continue |
| Spreadsheet | Fill cells and write formulas (`=B2*C2`, `=SUM(B2:B6)` or `=SOMME(B2:B6)`) | Explains a cell or an error, checks the sheet, suggests what to calculate |
| Slides | Build slides and start the show full screen | Checks a slide or the whole presentation, suggests slides for a topic |
| Code | Write commands that make a turtle draw, in English or French (`repeat 4 [ forward 50 right 90 ]`) | Explains the program, helps with an error, sets a challenge |

Work is saved in the browser for each learner. Writing, Spreadsheet and Slides
can also save a real LibreOffice file (`.odt`, `.ods`, `.odp`), which Microsoft
Office opens too, so learners can carry on in LibreOffice. LibreOffice is a free
download from <https://www.libreoffice.org>.

## How it uses hybrid AI

Every AI call goes through `js/hybrid-ai.js`, which uses **Firebase AI Logic**
hybrid inference (`getGenerativeModel` with `InferenceMode`). Prompts run on
Chrome's built-in Gemini Nano when it is ready and fall back to Gemini in the
cloud when it isn't. Each answer shows where it ran ("Answered on this computer
in 1.2 s" or "Answered online").

| Feature | Where it runs by default |
| --- | --- |
| Explain this part more simply | This computer, cloud if needed |
| Give me an example | This computer, cloud if needed |
| Ask about this part / Ask the helper | This computer, cloud if needed |
| Workshop helper (writing, spreadsheet, slides, code) | This computer, cloud if needed |
| New practice questions (structured JSON) | This computer, cloud if needed |
| Typing sentences from the helper | This computer, cloud if needed |
| Answers in Kreyòl ayisyen | Cloud first (Gemini Nano doesn't write Kreyòl) |

A teacher can switch the helper to **This computer only**, so learners'
questions never leave the lab, or to **Internet first**.

If Firebase isn't set up yet, the app talks to Chrome's Prompt API directly, so
the on-device helper still works fully offline.

## Run it on your computer

You need desktop Chrome 139 or later. Chrome's on-device model also needs at
least 22 GB of free disk space, and either a graphics card with more than 4 GB
of video memory or 16 GB of RAM with 4 or more CPU cores.

1. In Chrome, open `chrome://flags/#prompt-api-for-gemini-nano-multimodal-input`,
   set it to **Enabled** and restart Chrome.
2. In a terminal, from this folder, run `sh serve.sh`.
3. Open <http://localhost:8080> in Chrome.
4. Open **Teacher settings** and click **Download offline helper**. The model
   downloads once and can take several minutes.

To check the model from Chrome's DevTools console, run
`await LanguageModel.availability()`. It should say `available`.

## Turn on the cloud fallback (Firebase)

1. Create a Firebase project and add a Web app.
2. In the Firebase console, go to **AI Services > AI Logic**, click
   **Get started** and choose the **Gemini Developer API**.
3. Paste the web app's config into `js/firebase-config.js`.
4. Set up **App Check** with reCAPTCHA Enterprise and paste the site key into
   `js/firebase-config.js`. Firebase AI Logic requires App Check.
5. On localhost, the app uses the App Check debug provider. Open DevTools,
   copy the debug token it prints, and register it under
   **App Check > Apps > Manage debug tokens**. Never commit a debug token.
6. Deploy: `npx firebase-tools login`, then
   `npx firebase-tools deploy --only hosting --project YOUR_PROJECT_ID`.

The Firebase SDK (13.4.0) loads from the gstatic CDN, so there's no build step.

## Offline use

A service worker keeps the app, its fonts and the Firebase SDK on the computer
after the first visit. Lessons, quizzes, practice and the on-device helper then
work with no internet. When you change a file, bump `VERSION` in `sw.js`.

## Privacy

Learners pick or add a first name. Names, progress and settings stay in this
browser only and are never sent anywhere. Questions go to the cloud only when
the helper falls back to it, and never in **This computer only** mode.

## Change the lessons

Lessons live in `js/lessons.js` (computer basics), `js/lessons-office.js` and
`js/lessons-cs.js`, in English and French. Copy a lesson object and keep the
same fields. Set `track` to `basics`, `office` or `cs`, and `studio` to `write`,
`sheet`, `slides` or `code` to add a button that opens that Workshop tool.
Interface text is in `js/i18n.js` and `js/i18n-studio.js`.

## Files

```
index.html              page shell
css/styles.css          the exercise-book look
js/app.js               screens: learners, lessons, helper, Workshop, practice, settings
js/studio.js            the Workshop: writing, spreadsheet, slides and code editors
js/turtle.js            the small drawing language of the Code tool
js/sheet-engine.js      spreadsheet formulas
js/odf.js               saves LibreOffice files (.odt, .ods, .odp)
js/hybrid-ai.js         Firebase AI Logic hybrid inference + Chrome Prompt API fallback
js/firebase-config.js   your Firebase settings
js/lessons.js           lesson content: computer basics (EN/FR)
js/lessons-office.js    lesson content: office tools (EN/FR)
js/lessons-cs.js        lesson content: computer science (EN/FR)
js/practice.js          mouse and typing practice
js/store.js             learners, progress and settings (browser storage)
js/i18n.js              interface text (EN/FR)
js/i18n-studio.js       interface text for the Workshop (EN/FR)
sw.js                   offline cache
```

## License

Apache 2.0. See `LICENSE`.
