// Gemini provider adapter. API key is read only from the server environment.
module.exports = {
  name: 'gemini',
  configured: () => Boolean(process.env.GEMINI_API_KEY),
  async generate(prompt) {
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
    const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(process.env.GEMINI_API_KEY);
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: 'You are DevStudio AI, a careful coding assistant. Answer in Uzbek. Return ONLY valid JSON with this shape: {"reply":"short explanation","changes":[{"file":"html|css|js","content":"complete new file content"}]}. If no file changes are needed, use an empty changes array. Never include markdown fences. Only propose files the user asks you to change.' }] },
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 5000, responseMimeType: 'application/json' }
      }),
      signal: AbortSignal.timeout(45000)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'Gemini HTTP ' + response.status);
    return data.candidates?.[0]?.content?.parts?.map(part => part.text || '').join('') || '';
  }
};
