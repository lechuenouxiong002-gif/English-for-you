const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const SPEECH_KEY = process.env.SPEECH_KEY;
const SPEECH_REGION = process.env.SPEECH_REGION;

app.use(express.static(path.join(__dirname)));

app.get("/api/speech-token", async (_req, res) => {
  if (!SPEECH_KEY || !SPEECH_REGION) {
    return res.status(503).json({ error: "Speech service is not configured." });
  }

  try {
    const response = await fetch(
      `https://${SPEECH_REGION}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,
      {
        method: "POST",
        headers: { "Ocp-Apim-Subscription-Key": SPEECH_KEY, "Content-Length": "0" }
      }
    );
    if (!response.ok) {
      return res.status(502).json({ error: "Could not obtain speech token." });
    }
    const token = await response.text();
    res.setHeader("Cache-Control", "no-store");
    res.json({ token, region: SPEECH_REGION });
  } catch (_error) {
    res.status(500).json({ error: "Speech token service failed." });
  }
});

app.listen(PORT, () => console.log(`Duck English Practice server running on ${PORT}`));
