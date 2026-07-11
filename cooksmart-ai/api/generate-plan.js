import { validateMealPlanInput } from './lib/validation.js';
import { buildSystemPrompt, buildUserPrompt } from './lib/prompt-builder.js';
import { callAI } from './lib/ai-service.js';
import { parseMealPlanResponse } from './lib/response-parser.js';

function json(res, status, body) {
  res.setHeader('Content-Type', 'application/json');
  return res.status(status).json(body);
}

export default async function handler(req, res) {
  console.log('[CookSmart] === REQUEST ===', req.method, req.url);

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return json(res, 200, { success: true });
  if (req.method !== 'POST') return json(res, 405, { success: false, error: 'Method not allowed' });

  try {
    const errors = validateMealPlanInput(req.body);
    if (errors.length > 0) {
      return json(res, 400, { success: false, error: 'Validation failed', details: errors });
    }

    const systemPrompt = buildSystemPrompt();
    const userPrompt = buildUserPrompt(req.body);

    const content = await callAI(systemPrompt, userPrompt);
    const plan = parseMealPlanResponse(content);

    return json(res, 200, { success: true, data: plan });
  } catch (err) {
    console.error('[CookSmart] ERROR:', err.message);

    if (err.message === 'NVIDIA_API_KEY missing') {
      return json(res, 500, { success: false, error: 'NVIDIA_API_KEY missing' });
    }
    if (err.message.startsWith('AI API error')) {
      return json(res, 502, { success: false, error: err.message });
    }

    return json(res, 500, { success: false, error: err.message || 'Internal server error' });
  }
}
