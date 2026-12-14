# DeutschPath · Full mock exams (v4)

**Full mocks** in the navigation opens ten timed adult practice papers for each level A1 to C2. Quick sets and the shorter mixed sessions remain available under **Practice**. No ChatGPT, API key or paid service is required.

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


A standalone static site. No account, API key, backend, ChatGPT runtime or always-on computer is required. This branch is for a separate Cloudflare Pages project. It does not change the existing Worker on main.

## Publish the pages branch

1. In Cloudflare open Workers & Pages → Create application → Continue to Pages → Import an existing Git repository.
2. Choose MarianAnthonyRaju/deutschpath, then select the **pages** branch as the production branch. Choose an unused name such as deutschpath-practice.
3. Use no framework preset, leave the root directory at the repository root, use `node build.cjs` as the build command and `dist` as the output directory. No deployment command or environment variables are required.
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
