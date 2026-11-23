# DeutschPath — Goethe-style German Practice (A1–C2)

A responsive, no-dependency website for independent German exam preparation. **Not an official Goethe-Institut product or certified exam simulator.** All reading/listening passages and tasks in this package are original, short practice exercises. For full official exam mock papers, use https://www.goethe.de/en/spr/prf/ueb.html.

## Features

- Choose A1, A2, B1, B2, C1 or C2; **eight original mini-mock sets at each level (48 in total)**.
- Practice **Reading (Lesen), Listening (Hören), Writing (Schreiben), Speaking (Sprechen)** individually within any set, or complete a four-section mini-mock.
- Listen to German scripts using the device's text-to-speech (0.7–1.15× playback speed). **Synthetic voice, not recorded Goethe audio**.
- Answer explanations after submission for each multiple-choice question, including a language tip.
- Writing and speaking answer guidance, model answers, common-pattern feedback and a rough keyword/length rubric. **It is not an AI-based or reliable grammar/pronunciation grader**; estimated scores are clearly identified.
- Optional speech-to-text and microphone recording, when supported by the browser. Microphone audio is not uploaded; it is not persisted to score history.
- Progress dashboard, score trends, results by skill, comparisons with previous attempts at the **same level and mode**.
- Save completed scores and unfinished exams automatically using browser localStorage. Export/import JSON to transfer your history between devices.
- English/Telugu interface guidance; German learning materials remain in German.
- Mobile layout and PWA assets; install to a home screen from a suitable HTTPS host.

## Run locally

Open `index.html` in a browser, or for service worker/offline features run a local server in the website folder:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000/`.

## Deploy for access on your phone

### Cloudflare Pages (recommended static hosting)

1. Create a GitHub repository and upload **all files in this folder to its root** (or upload the extracted files directly to Cloudflare Pages via Direct Upload).
2. In Cloudflare → Workers & Pages → Create → Pages → Connect to Git, select the repository.
3. Select framework preset **None**, no build command, output directory **/** (repository root; if prompted use the folder where `index.html` lives).
4. Deploy and open your new `*.pages.dev` address on mobile.
5. Add to Home Screen from your mobile browser to use the app-like interface. HTTPS enables microphone features, subject to browser permissions and support.

You may alternatively publish the same files on GitHub Pages, Netlify, or Vercel as a plain static site.

## Important limitations and privacy

**Device-local history only.** Without a connected database and account sign-in, scores do not automatically synchronize between different phones/computers or browsers. Use Export and Import from Score history to move or back up results. Clearing browser website data may erase scores. Private browsing may not persist.

**No official exam grading.** Reading/listening mini-question scores are deterministic. Writing and speaking use an approximate keyword/word-count rubric and can miss valid paraphrases or grammar problems; review the model answers yourself or with a teacher. Don't treat the percentage as an official Goethe score or a pass/fail prediction.

**Speech considerations.** Text-to-speech availability/quality depends on installed device voices. Speech recognition may require supported browsers and may send audio to your browser provider according to browser settings. The site's own scripts do not send answers or recordings to any server. Recorder playback is temporary and recordings are not preserved after leaving the section. For reliable private practice, use a typed transcript.

This site is independent and is **not affiliated with Goethe-Institut**.
