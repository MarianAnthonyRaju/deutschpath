# DeutschPath · German exam practice

A standalone static site. No account, API key, backend, ChatGPT runtime or always-on computer is required. This branch is for a separate Cloudflare Pages project. It does not change the existing Worker on main.

## Publish the pages branch

1. In Cloudflare open Workers & Pages → Create application → Continue to Pages → Import an existing Git repository.
2. Choose MarianAnthonyRaju/deutschpath, then select the **pages** branch as the production branch. Choose an unused name such as deutschpath-practice.
3. Use no framework preset, leave the root directory at the repository root, use `node build.cjs` as the build command and `dist` as the output directory. No deployment command or environment variables are required.
4. Save and Deploy. Use the address assigned by Pages after the build passes. If a deploy command is required, you are in the Workers flow. Go back and choose Pages.

For a quick preview after downloading the branch ZIP, extract it and open index.html. Microphone and installation features work best on HTTPS. The static assets can also be served from the root of another host.

## Practice

Each level has eight original quick sets, two extended sets and a longer mixed review. Each original set contains a reading text, a listening script, a writing prompt and a speaking task. In total there are 432 distinct objective questions and 120 open tasks. Mixed reviews reuse the same bank. They are deliberately excluded from those counts.

- Choose Practice exams to open any set or a single skill. Sets 09 and 10 introduce new tasks. Match notices or viewpoints, evaluate statements and complete text gaps, depending on level.
- Mixed practice combines 15, 20 or 30 items per receptive skill, depending on level. Free practice permits replay. Timed practice uses study targets, two starts per track at normal speed and forward-only sections. The timer continues after leaving and does not force submission. These are training settings, not official exam timings, lengths or recording rules.
- Writing and speaking estimates combine task keywords (60%), length (20%), punctuation (10%) and a connector check (10%). A manual speaking rating overrides that estimate. Review the suggestions, task points and examples yourself. Short sample excerpts illustrate possible openings. A four-skill percentage averages all included section percentages. These scores cannot predict an official pass or assess pronunciation.
- The EN / తెలుగు switch changes interface labels and provides selected strategy notes in Telugu. Specific answer reasoning is in English. German questions stay in German.
- Playback uses a browser German speech voice. Voice quality and offline availability depend on your system. Transcription may use your browser provider's network service. Optional recordings are temporary. Only written text, including transcripts, is retained in your answers.
- One draft and up to 500 results are kept per browser origin. Existing v1 keys and set indices are retained. Use Score history → Export results before changing addresses, then Import results on the new address. Exported files contain your answers. No automatic sync. Clear site data only after backing up.

## Checks

Run `node build.cjs` with Node 20 or later. It runs tests using simulated DOM, storage and browser speech services and copies only the public assets to dist. The included JavaScript checks cover all six levels, scoring, written answers, explanation rendering, simulated playback, timed limits, draft resume, imports and exports. The build does not test real devices.

After deployment, check phone and desktop layouts, a German voice, replay, microphone allow and deny, optional transcription, recording playback, result reload and offline reload after the first visit. Bump the cache version in sw.js when releasing new assets.

## References

Original independent exercises. The site is not endorsed by Goethe-Institut. For full-length practice with authentic audio, use the links under Study resources.

- [Official Goethe practice materials A1–C2](https://www.goethe.de/ins/de/en/prf/exc.html)
- [Official accessible adult model exams](https://www.goethe.de/ins/in/en/spr/prf/ueb/bpf.html)
- [Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
