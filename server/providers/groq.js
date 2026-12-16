// Groq provider adapter. API key is read only from the server environment.
module.exports = {
  name: 'groq',
  configured: () => Boolean(process.env.GROQ_API_KEY),
  async generate(prompt) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer ' + process.env.GROQ_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        messages: [
          { role: 'system', content: 'You are DevStudio AI, a careful coding assistant. Answer in Uzbek. Return ONLY valid JSON with this shape: {"reply":"short explanation","changes":[{"file":"html|css|js","content":"complete new file content"}]}. If no file changes are needed, use an empty changes array. Never include markdown fences. Only propose files the user asks you to change.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        max_tokens: 5000,
        response_format: { type: 'json_object' }
      }),
      signal: AbortSignal.timeout(45000)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'Groq HTTP ' + response.status);
    return data.choices?.[0]?.message?.content || '';
  }
};
