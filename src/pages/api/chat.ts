import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { messages } = req.body;
  const apiKey = process.env.RAKUTEN_AI_GATEWAY_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'RAKUTEN_AI_GATEWAY_KEY not configured' });
  }

  const response = await fetch('https://api.ai.public.rakuten-it.com/anthropic/v1/messages', {
    method: 'POST',
    headers: {
      'Authorization': apiKey,
      'anthropic-version': '2023-06-01',
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      stream: true,
      system: 'You are Stella, a UX research assistant for Rakuten\'s design team. You help with user research, synthesis, personas, journey maps, and design strategy.',
      messages: messages.map((m: { role: string; content: string }) => ({ role: m.role, content: m.content })),
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    return res.status(response.status).json({ error });
  }

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('X-Accel-Buffering', 'no');

  const body = response.body;
  if (!body) {
    res.end();
    return;
  }

  const reader = body.getReader();
  const decoder = new TextDecoder();
  let reading = true;

  while (reading) {
    const { done, value } = await reader.read();
    if (done) { reading = false; break; }

    const chunk = decoder.decode(value);
    const lines = chunk.split('\n');

    for (const line of lines) {
      if (line.startsWith('data: ')) {
        const data = line.slice(6);
        if (data === '[DONE]') { reading = false; break; }
        try {
          const parsed = JSON.parse(data);
          if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
            res.write(`data: ${JSON.stringify({ choices: [{ delta: { content: parsed.delta.text } }] })}\n\n`);
          }
        } catch { /* ignore parse errors */ }
      }
    }
  }

  res.end();
}
