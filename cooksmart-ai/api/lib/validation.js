export const DIET_TYPES = ['vegetarian', 'non-vegetarian', 'vegan'];
export const CUISINES = ['italian', 'mexican', 'indian', 'chinese', 'japanese', 'mediterranean', 'american', 'thai', 'middle-eastern', 'french'];
export const FITNESS_GOALS = ['weight-loss', 'muscle-gain', 'maintain-weight', 'high-protein', 'low-carb', 'keto', 'balanced'];
export const BUDGET_RANGES = ['low', 'medium', 'high'];
export const COOKING_TIMES = ['quick', 'medium', 'any'];

export function validateMealPlanInput(data) {
  const errors = [];
  if (!data || typeof data !== 'object') return ['Request body is missing'];
  if (!DIET_TYPES.includes(data.diet)) errors.push(`Diet must be one of: ${DIET_TYPES.join(', ')}`);
  if (!BUDGET_RANGES.includes(data.budget)) errors.push(`Budget must be one of: ${BUDGET_RANGES.join(', ')}`);
  if (!COOKING_TIMES.includes(data.cookingTime)) errors.push(`Cooking time must be one of: ${COOKING_TIMES.join(', ')}`);
  const people = Number(data.people);
  if (!Number.isInteger(people) || people < 1 || people > 20) errors.push('Number of people must be between 1 and 20');
  if (!CUISINES.includes(data.cuisine)) errors.push(`Cuisine must be one of: ${CUISINES.join(', ')}`);
  if (!FITNESS_GOALS.includes(data.fitnessGoal)) errors.push(`Fitness goal must be one of: ${FITNESS_GOALS.join(', ')}`);
  if (typeof data.breakfast !== 'boolean' || typeof data.lunch !== 'boolean' || typeof data.dinner !== 'boolean') {
    errors.push('Breakfast, lunch, and dinner must be boolean values');
  }
  if (!data.breakfast && !data.lunch && !data.dinner) errors.push('At least one meal must be selected');
  return errors;
}
