const apiKey = process.env.ANTHROPIC_AUTH_TOKEN || process.env.HAMUGAO_API_KEY;
if (!apiKey) {
  console.error('Set ANTHROPIC_AUTH_TOKEN or HAMUGAO_API_KEY to your hmg-live-... key.');
  process.exit(1);
}

const res = await fetch('https://hamugao.com/api/v1/messages', {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    'x-api-key': apiKey,
    'anthropic-version': '2023-06-01',
  },
  body: JSON.stringify({
    model: process.env.ANTHROPIC_MODEL || 'hamugao-1-flash',
    max_tokens: 128,
    messages: [{ role: 'user', content: 'Reply with OK and your model name.' }],
  }),
});

if (!res.ok) {
  console.error('Request failed:', res.status, await res.text());
  process.exit(1);
}

const data = await res.json();
console.log('Connected to Hamugao AI /api/v1/messages:', JSON.stringify(data.content, null, 2));
