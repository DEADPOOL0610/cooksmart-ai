function sanitizeMeal(meal) {
  if (!meal || typeof meal !== 'object') return null;
  return {
    name: String(meal.name || ''),
    description: String(meal.description || ''),
    calories: Number(meal.calories) || 0,
    protein: String(meal.protein || ''),
    prepTime: String(meal.prepTime || ''),
    ingredients: Array.isArray(meal.ingredients) ? meal.ingredients.map(String) : [],
  };
}

function sanitizeGroceryItem(item) {
  if (!item || typeof item !== 'object') return null;
  return {
    item: String(item.item || ''),
    quantity: String(item.quantity || ''),
    category: ['produce', 'dairy', 'meat', 'pantry', 'spices', 'other'].includes(item.category) ? item.category : 'other',
  };
}

function sanitizeSubstitution(sub) {
  if (!sub || typeof sub !== 'object') return null;
  return { ingredient: String(sub.ingredient || ''), substitution: String(sub.substitution || ''), reason: String(sub.reason || '') };
}

function sanitizeTimelineEntry(entry) {
  if (!entry || typeof entry !== 'object') return null;
  return { time: String(entry.time || ''), task: String(entry.task || ''), meal: ['breakfast', 'lunch', 'dinner'].includes(entry.meal) ? entry.meal : 'breakfast' };
}

function sanitizeBudgetAnalysis(b) {
  if (!b || typeof b !== 'object') return { totalEstimate: '', costPerServing: '', savings: '', notes: '' };
  return { totalEstimate: String(b.totalEstimate || ''), costPerServing: String(b.costPerServing || ''), savings: String(b.savings || ''), notes: String(b.notes || '') };
}

export function parseMealPlanResponse(content) {
  if (!content || typeof content !== 'string') {
    return { breakfast: null, lunch: null, dinner: null, groceryList: [], ingredientSubstitutions: [], budgetAnalysis: { totalEstimate: '', costPerServing: '', savings: '', notes: '' }, cookingTimeline: [], healthyTips: [] };
  }

  let cleaned = content.trim();
  const fenced = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fenced) cleaned = fenced[1].trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch {
    const objMatch = cleaned.match(/\{[\s\S]*\}/);
    if (objMatch) { try { parsed = JSON.parse(objMatch[0]); } catch { parsed = null; } }
    else { parsed = null; }
  }

  if (!parsed || typeof parsed !== 'object') {
    return { breakfast: null, lunch: null, dinner: null, groceryList: [], ingredientSubstitutions: [], budgetAnalysis: { totalEstimate: '', costPerServing: '', savings: '', notes: '' }, cookingTimeline: [], healthyTips: [] };
  }

  return {
    breakfast: sanitizeMeal(parsed.breakfast),
    lunch: sanitizeMeal(parsed.lunch),
    dinner: sanitizeMeal(parsed.dinner),
    groceryList: Array.isArray(parsed.groceryList) ? parsed.groceryList.map(sanitizeGroceryItem).filter(Boolean) : [],
    ingredientSubstitutions: Array.isArray(parsed.ingredientSubstitutions) ? parsed.ingredientSubstitutions.map(sanitizeSubstitution).filter(Boolean) : [],
    budgetAnalysis: sanitizeBudgetAnalysis(parsed.budgetAnalysis),
    cookingTimeline: Array.isArray(parsed.cookingTimeline) ? parsed.cookingTimeline.map(sanitizeTimelineEntry).filter(Boolean) : [],
    healthyTips: Array.isArray(parsed.healthyTips) ? parsed.healthyTips.map(String) : [],
  };
}
