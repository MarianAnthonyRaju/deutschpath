# DeutschPath · Full mock exams and optional Gemini examiner (v5)

**Full mocks** in the navigation opens ten timed adult practice papers for each level A1 to C2. Quick sets and the shorter mixed sessions remain available under **Practice**. The exams work independently of ChatGPT and without a key. Only the optional AI review needs a Gemini project.

| Level | Reading | Listening | Writing | Speaking | Speaking prep | Reading + listening items per paper |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| A1 | 25 | 20 | 20 | 15 | — | 15 + 15 |
| A2 | 30 | 30 | 30 | 15 | — | 20 + 20 |
| B1 | 65 | 40 | 60 | 15 | 15 | 30 + 30 |
| B2 | 65 | 40 | 75 | 15 | 15 | 30 + 30 |
| C1 | 65 | 40 | 75 | 20 | 20 | 30 + 30 |
| C2 | 80 | 35 | 80 | 15 | 15 | 30 + 30 |

Times are target minutes based on Goethe’s adult module descriptions. Audio length and paired speaking can vary in a real exam. The app uses a fixed order, one module clock at a time and optional breaks between modules. Starting a module starts its clock. Leaving the page does not pause it. At expiry it locks, including after a reload. The speaking clock starts when preparation ends. Use **Scores** to export or import both types of completed attempts. Start a retake from a review or a paper card. One full mock draft and one shorter practice draft can coexist. Retakes keep the same tasks. This browser stores the last 300 mock attempts subject to available storage. Back up results regularly.

There are 3,100 distinct objective question strings, 980 source blocks and 280 writing and speaking tasks across the new papers. They are generated deterministically from an authored German scenario bank. Topics, reasoning patterns, sentence frames and some distractors recur. This is a simulation. It does not reproduce official papers, grade boundaries, exact passage lengths or audio production. Some formats are adapted for independent use, including text-based picture substitutes, prompted solo speaking and two general C2 essay options without literature tasks. The listening player uses a German browser voice. Check voice availability before starting. Recordings stay temporary unless downloaded. Writing and speaking on full mocks include examples and self-review rather than certified scores. The separate quick-practice estimates below do not apply to full mocks.

Run **node build.cjs** to validate all 60 papers, exercise the original bank and create the static **dist** folder. The source check compares literal prompts and keyed options. It does not validate every semantic distinction. Keep the deterministic generation stable for saved attempts. For incompatible future revisions, version the paper bank alongside saved results.

Timing and format references: [Adult training materials](https://www.goethe.de/ins/in/en/spr/prf/ueb/bpf.html), [A1](https://www.goethe.de/ins/in/en/spr/prf/gzsd1.cfm), [A2](https://www.goethe.de/ins/de/en/prf/gzsd2/wi2.html), [B1](https://www.goethe.de/ins/in/en/m/spr/prf/gzb1.cfm), [B2](https://www.goethe.de/ins/in/en/m/spr/prf/gzb2.cfm), [C1](https://www.goethe.de/ins/in/en/m/spr/prf/gzc1.cfm), [C2](https://www.goethe.de/ins/in/en/m/spr/prf/gzc2.cfm).


## Gemini examiner for writing and speaking

Open **AI examiner**, choose a level and a task, or open a writing or speaking response in a finished exam. Choose the interface language for English or Telugu feedback. Review the text or play the clip before sending. For speaking, record up to five minutes, choose an audio file or type a German transcript. With audio attached, typed notes are excluded. Only **Send** submits the task, learner response and up to four recent conversation turns to Gemini through this project's Pages Function. The separate browser dictation feature in quick practice may use its own speech service.

Reports include task fulfilment, organisation, vocabulary and grammar, each worth up to 25 practice points. Review sentence corrections, a German rewrite and a next exercise. For speaking, listen to a German follow-up and answer it. Audio may also receive tentative pronunciation and fluency comments. Typed transcripts can only be reviewed for language. These estimates can be wrong and leave previous exam marks unchanged.

**Activation on deutschpath-practice**

1. Use [Google AI Studio](https://aistudio.google.com/api-keys) to create a Gemini API key for an eligible free-tier project. Confirm the project tier and quota before use. Do not enable billing if you only want free practice.
2. In [Cloudflare](https://dash.cloudflare.com/) open Workers & Pages → deutschpath-practice → Settings → Variables and Secrets. In Production, add and encrypt `GEMINI_API_KEY` with the Google key and `EXAMINER_PASSWORD` with a different random 16–128 character password. Use 20 or more characters. Store them privately. Keep both out of Git, chat, build output and screenshots.
3. Confirm the production branch is `pages`, the build command is `node build.cjs` with Node 20 or later, and the output directory is `dist`. Redeploy the latest commit after saving the secrets. The root-level `functions/api/examiner.js` is deployed by Pages alongside the static build. Uploading just the static folder omits the server function.
4. Check [/api/examiner](https://deutschpath-practice.pages.dev/api/examiner) for a JSON response. A true ready flag checks configuration only. Open [DeutschPath](https://deutschpath-practice.pages.dev/), choose **AI examiner**, enter only the examiner password and send a fictional sample to verify model access. If the old interface appears, refresh after the service worker updates. Preserve browser data to keep existing attempts.

The Pages Function uses Gemini 3.5 Flash-Lite. By default access lasts until lock or reload. On a private device, select Remember this device for 30 days for a signed, secure HttpOnly cookie on this hostname. Use Lock to clear it. Changing the password and redeploying invalidates prior cookies. Anyone with that password can use your project's quota. Rotate it in Cloudflare and redeploy if shared accidentally. The website sends no Gemini key to learners. On the free tier Google may use submissions to improve products. Avoid personal details and other people's voices. Read [pricing and data use](https://ai.google.dev/gemini-api/docs/pricing) and [Cloudflare secrets](https://developers.cloudflare.com/pages/functions/bindings/#secrets).

The last 30 reports, including answers and transcripts, are held in browser storage and included in score exports. Clear reports from **Scores**. Exam recordings are kept temporarily in this tab (up to eight recent exam clips), and the most recent audio report supports replay until reload or replacement. Audio is excluded from exports. A reload clears unsent examiner drafts. Examiner tests use simulated responses and never consume Gemini quota.

## First-time Pages setup for a new project only

1. In Cloudflare open Workers & Pages → Create application → Continue to Pages → Import an existing Git repository.
2. Choose MarianAnthonyRaju/deutschpath, then select the **pages** branch as the production branch. Choose an unused name such as deutschpath-practice.
3. Use no framework preset, leave the root directory at the repository root, use `node build.cjs` as the build command and `dist` as the output directory. Static exams work without environment variables. See the steps above for AI review.
4. Save and Deploy. Use the address assigned by Pages after the build passes. If a deploy command is required, you are in the Workers flow. Go back and choose Pages.

For a quick preview after downloading the branch ZIP, extract it and open index.html. Microphone and installation features work best on HTTPS. The static assets can also be served from the root of another host.

## Short practice sets and mixed review

Each level has eight original quick sets, two extended sets and a longer mixed review. Each original set contains a reading text, a listening script, a writing prompt and a speaking task. In total there are 432 distinct objective questions and 120 open tasks. Mixed reviews reuse the same bank. They are deliberately excluded from those counts.

- Choose Practice to open any set or a single skill. Sets 09 and 10 introduce new tasks. Match notices or viewpoints, evaluate statements and complete text gaps, depending on level.
- Mixed practice combines 15, 20 or 30 items per receptive skill, depending on level. Free practice permits replay. Timed practice uses study targets, two starts per track at normal speed and forward-only sections. The timer continues after leaving and does not force submission. These are training settings, not official exam timings, lengths or recording rules.
- Writing and speaking estimates combine task keywords (60%), length (20%), punctuation (10%) and a connector check (10%). A manual speaking rating overrides that estimate. Review the suggestions, task points and examples yourself. Short sample excerpts illustrate possible openings. A four-skill percentage averages all included section percentages. These scores cannot predict an official pass or assess pronunciation.
- The EN / తెలుగు switch changes interface labels and provides selected strategy notes in Telugu. Specific answer reasoning is in English. German questions stay in German.
- Playback uses a browser German speech voice. Voice quality and offline availability depend on your system. Transcription may use your browser provider's network service. Optional recordings are temporary. Only written text, including transcripts, is retained in your answers.
- One draft and up to 500 results are kept per browser origin. Existing v1 keys and set indices are retained. Use Scores → Export results before changing addresses, then Import results on the new address. Exported files contain your answers. No automatic sync. Clear site data only after backing up.

## Checks

Run `node build.cjs` with Node 20 or later. It runs tests using simulated DOM, storage and browser speech services and copies only the public assets to dist. The included JavaScript checks cover all six levels, scoring, written answers, explanation rendering, simulated playback, timed limits, draft resume, imports and exports. The build does not test real devices.

After deployment, check phone and desktop layouts, a German voice, replay, microphone allow and deny, optional transcription, recording playback, result reload and offline reload after the first visit. Bump the cache version in sw.js when releasing new assets.

## References

Original independent exercises. The site is not endorsed by Goethe-Institut. For full-length practice with authentic audio, use the links under Study.

- [Official Goethe practice materials A1–C2](https://www.goethe.de/ins/de/en/prf/exc.html)
- [Official accessible adult model exams](https://www.goethe.de/ins/in/en/spr/prf/ueb/bpf.html)
- [Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
