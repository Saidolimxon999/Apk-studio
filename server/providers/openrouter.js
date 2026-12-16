// OpenRouter provider adapter. Prefer free model routing; API key remains server-side.
module.exports = {
  name: 'openrouter',
  configured: () => Boolean(process.env.OPENROUTER_API_KEY),
  async generate(prompt) {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + process.env.OPENROUTER_API_KEY,
        'Content-Type': 'application/json',
        'HTTP-Referer': process.env.APP_PUBLIC_URL || 'https://saidolimxon999.github.io/Apk-studio/',
        'X-Title': 'DevStudio AI'
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || 'openrouter/free',
        messages: [
          { role: 'system', content: 'You are DevStudio AI, a careful coding assistant. Answer in Uzbek. Return ONLY valid JSON with this shape: {"reply":"short explanation","changes":[{"file":"html|css|js","content":"complete new file content"}]}. If no file changes are needed, use an empty changes array. Never include markdown fences. Only propose files the user asks you to change.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.2,
        max_tokens: 5000
      }),
      signal: AbortSignal.timeout(45000)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'OpenRouter HTTP ' + response.status);
    return data.choices?.[0]?.message?.content || '';
  }
};
