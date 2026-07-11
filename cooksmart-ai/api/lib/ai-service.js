const BASE_URL = 'https://integrate.api.nvidia.com/v1';

export async function callAI(systemPrompt, userPrompt) {
  const apiKey = process.env.NVIDIA_API_KEY;

  if (!apiKey) {
    throw new Error('NVIDIA_API_KEY missing');
  }

  const model = process.env.AI_MODEL || 'nvidia/nemotron-3-ultra-550b-a55b';

  console.log('[CookSmart] Calling NVIDIA API, model:', model);

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 8192,
      top_p: 0.95,
    }),
  });

  console.log('[CookSmart] NVIDIA status:', response.status);

  const rawText = await response.text();
  console.log('[CookSmart] NVIDIA raw:', rawText);

  if (!response.ok) {
    throw new Error(`AI API error (${response.status}): ${rawText}`);
  }

  const data = JSON.parse(rawText);

  if (!data.choices || !data.choices[0] || !data.choices[0].message) {
    throw new Error('Invalid response structure from AI service');
  }

  return data.choices[0].message.content || '';
}
