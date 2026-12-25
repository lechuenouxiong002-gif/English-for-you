# Deployment checklist

- [ ] Upload `index.html` to GitHub Pages root.
- [ ] Confirm category cards open without category locks.
- [ ] Test all 12 activity cards and group unlocking.
- [ ] Deploy `server.js` to a Node.js host (not GitHub Pages).
- [ ] Set `SPEECH_KEY`, `SPEECH_REGION`, and `ALLOWED_ORIGIN` as host environment variables.
- [ ] Set `window.SPEECH_API_BASE` in `index.html` to the backend URL.
- [ ] Test `/api/health` and `/api/speech-token`.
- [ ] Test pronunciation with a quiet room and microphone permission.
- [ ] Export a student backup JSON.
