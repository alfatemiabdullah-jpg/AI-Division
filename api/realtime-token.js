// Creates a short-lived Realtime client secret for the browser.
// The visitor's standard API key is accepted only for this request.
// Do not log, persist, or return the standard API key.
module.exports = async function handler(req, res) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  let body = req.body || {};
  if (typeof body === "string") {
    try { body = JSON.parse(body); }
    catch (_) { return res.status(400).json({ error: "Invalid request." }); }
  }

  const apiKey = typeof body.apiKey === "string" ? body.apiKey.trim() : "";
  const character = typeof body.character === "string" ? body.character : "Maya";
  if (!apiKey || apiKey.length > 300 || !/^sk-[A-Za-z0-9_-]+$/.test(apiKey)) {
    return res.status(400).json({ error: "Enter a valid API key format." });
  }

  const characters = {
    Maya: "You are Maya, a friendly and calm English speaking practice partner.",
    Lina: "You are Lina, a cheerful and encouraging English speaking practice partner.",
    Abdullah: "You are Abdullah, a patient and helpful English speaking practice partner."
  };
  const instructions = (characters[character] || characters.Maya) +
    " You are an AI, not a human. Help a school-age learner practise spoken English. " +
    "Use simple natural English, speak clearly and briefly, ask one question at a time, " +
    "and gently correct mistakes when useful. Keep the conversation age-appropriate.";

  try {
    const upstream = await fetch("https://api.openai.com/v1/realtime/client_secrets", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + apiKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        expires_after: { anchor: "created_at", seconds: 600 },
        session: {
          type: "realtime",
          model: "gpt-realtime-2.1",
          instructions,
          audio: {
            input: {
              transcription: { model: "gpt-4o-mini-transcribe" },
              turn_detection: { type: "server_vad" }
            },
            output: { voice: "marin" }
          }
        }
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return res.status(upstream.status === 401 ? 401 : 502).json({
        error: upstream.status === 401
          ? "The API key was not accepted. Check it and try again."
          : "Could not start the voice service. Please check API access and try again."
      });
    }

    if (!data || typeof data.value !== "string" || !data.value) {
      return res.status(502).json({ error: "The voice service did not return a session token." });
    }
    return res.status(200).json({ value: data.value, expires_at: data.expires_at || null });
  } catch (_) {
    return res.status(502).json({ error: "Could not reach the voice service. Please try again." });
  }
};
