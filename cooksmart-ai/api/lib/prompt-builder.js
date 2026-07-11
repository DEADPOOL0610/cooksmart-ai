export function buildSystemPrompt() {
  return `You are a professional chef and nutritionist AI. Generate a personalized meal plan as VALID JSON only.

CRITICAL: Return ONLY a valid JSON object. No markdown, no code fences, no explanation, no extra text.

The JSON must use this exact structure:
{
  "breakfast": { "name": "string", "description": "string", "calories": number, "protein": "string", "prepTime": "string", "ingredients": ["string"] },
  "lunch": { "name": "string", "description": "string", "calories": number, "protein": "string", "prepTime": "string", "ingredients": ["string"] },
  "dinner": { "name": "string", "description": "string", "calories": number, "protein": "string", "prepTime": "string", "ingredients": ["string"] },
  "groceryList": [{ "item": "string", "quantity": "string", "category": "produce|dairy|meat|pantry|spices|other" }],
  "ingredientSubstitutions": [{ "ingredient": "string", "substitution": "string", "reason": "string" }],
  "budgetAnalysis": { "totalEstimate": "string", "costPerServing": "string", "savings": "string", "notes": "string" },
  "cookingTimeline": [{ "time": "string", "task": "string", "meal": "breakfast|lunch|dinner" }],
  "healthyTips": ["string"]
}`;
}

export function buildUserPrompt(data) {
  const meals = [];
  if (data.breakfast) meals.push('Breakfast');
  if (data.lunch) meals.push('Lunch');
  if (data.dinner) meals.push('Dinner');
  let p = `Generate a ${data.diet} meal plan for ${data.people} people.\nBudget: ${data.budget}\nPreferred cooking time: ${data.cookingTime}\nCuisine: ${data.cuisine}\nFitness goal: ${data.fitnessGoal}\nMeals needed: ${meals.join(', ')}\n`;
  if (data.ingredients) p += `Available ingredients: ${data.ingredients}\n`;
  if (data.allergies) p += `Allergies/restrictions: ${data.allergies}\n`;
  p += '\nReturn ONLY valid JSON with the exact schema specified. Do NOT include ``` markers.';
  return p;
}
