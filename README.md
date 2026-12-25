# DUCK ENGLISH PRACTICE

A mobile-friendly static website trial for Duck English Class.

## Current navigation rules

- All 24 vocabulary categories are always open. Students may choose any category in any order.
- Inside each category, only Stage 1 (Look & Learn) and Stage 2 (Listen & Repeat) are available in this trial build.
- Stages 3–12 are shown as locked previews.
- The prototype saves basic activity progress locally in the browser (`localStorage`).
- The Record & Compare page currently checks microphone capture quality only. It does **not** calculate a pronunciation accuracy score. A validated phoneme-level assessment service and recorded reference audio are needed before showing a real score.

## Publish with GitHub Pages

1. Create a new repository on GitHub (for example, `duck-english-practice`).
2. Upload `index.html` and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages section.

## Run locally

Open `index.html` in a browser for basic browsing. Microphone recording requires a secure context such as HTTPS (GitHub Pages provides HTTPS) or localhost.

## Important development notes

This is a front-end trial build, not a production learning platform yet. The Animals category now contains 25 lesson entries with picture emoji, English word, IPA, Lao meaning, example sentence, Lao translation, audio playback using browser speech synthesis, and previous/next navigation. Vocabulary for the other 23 categories, the complete interactive exercise engines, final quiz, student accounts, cloud sync, and real pronunciation assessment still need to be implemented.

## Pronunciation assessment (Listen & Repeat)

The Listen & Repeat lesson now includes:
- Listen to the reference word using browser speech synthesis.
- Speak into the microphone.
- Receive an actual Azure Speech Pronunciation Assessment `AccuracyScore` from 0–100.
- Retry as often as needed. The 75% target is shown as practice feedback.

### Important: GitHub Pages alone cannot run the assessment backend

The browser requests `/api/speech-token`. The included `server.js` keeps the Azure Speech key on the server and returns a short-lived token. Do not put `SPEECH_KEY` in `index.html` or commit a real key to GitHub.

To enable real scores:
1. Create an Azure AI Speech resource and enable the Speech service in a supported region.
2. Deploy this project to a Node.js host that supports server routes (for example, a Node app host). GitHub Pages can host the static files, but it cannot run `server.js`.
3. Set environment variables `SPEECH_KEY` and `SPEECH_REGION` in the hosting provider's dashboard.
4. Serve the website and `/api/speech-token` from the same HTTPS origin, or configure a secure same-origin proxy.
5. Test with a quiet room and a supported browser microphone.

The score shown is the provider's phoneme-based word accuracy score, not a human-grade guarantee. Accent variation may affect results; if the service cannot hear a clear word, the app asks the learner to try again rather than inventing a percentage.

## GitHub Pages trial mode

On GitHub Pages, students can:
- Open the available categories and the first two activities.
- Study the Animals lesson words.
- Listen to the word, record their own voice, stop, and play the recording.
- Move between words without scrolling to the bottom of the page.

The real pronunciation percentage is intentionally not fabricated. GitHub Pages is static hosting and cannot run the included `server.js` token endpoint. The **Check pronunciation score** button explains that the Node.js backend and Azure Speech credentials must be deployed/configured first. The recording and playback controls work on an HTTPS GitHub Pages URL when microphone permission is granted.
