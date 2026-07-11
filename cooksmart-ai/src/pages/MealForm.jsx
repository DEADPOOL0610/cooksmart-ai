import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Loader2 } from 'lucide-react';

const DIET_OPTIONS = [
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'non-vegetarian', label: 'Non-Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
];

const BUDGET_OPTIONS = [
  { value: 'low', label: 'Low', desc: 'Budget-friendly' },
  { value: 'medium', label: 'Medium', desc: 'Moderate spending' },
  { value: 'high', label: 'High', desc: 'Premium ingredients' },
];

const TIME_OPTIONS = [
  { value: 'quick', label: 'Quick', desc: 'Under 30 mins' },
  { value: 'medium', label: 'Medium', desc: '30-60 mins' },
  { value: 'any', label: 'Any', desc: 'No preference' },
];

const CUISINE_OPTIONS = [
  'italian', 'mexican', 'indian', 'chinese', 'japanese',
  'mediterranean', 'american', 'thai', 'middle-eastern', 'french',
];

const FITNESS_OPTIONS = [
  { value: 'weight-loss', label: 'Weight Loss' },
  { value: 'muscle-gain', label: 'Muscle Gain' },
  { value: 'maintain-weight', label: 'Maintain Weight' },
  { value: 'high-protein', label: 'High Protein' },
  { value: 'low-carb', label: 'Low Carb' },
  { value: 'keto', label: 'Keto' },
  { value: 'balanced', label: 'Balanced' },
];

const PEOPLE_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

export default function MealForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    diet: '',
    budget: '',
    cookingTime: '',
    people: 2,
    ingredients: '',
    cuisine: '',
    fitnessGoal: '',
    breakfast: true,
    lunch: true,
    dinner: true,
    allergies: '',
  });

  function update(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  }

  function validate() {
    const e = {};
    if (!form.diet) e.diet = 'Select a diet type';
    if (!form.budget) e.budget = 'Select a budget';
    if (!form.cookingTime) e.cookingTime = 'Select cooking time';
    if (!form.cuisine) e.cuisine = 'Select a cuisine';
    if (!form.fitnessGoal) e.fitnessGoal = 'Select a fitness goal';
    if (!form.breakfast && !form.lunch && !form.dinner) e.meals = 'Select at least one meal';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/generate-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diet: form.diet,
          budget: form.budget,
          cookingTime: form.cookingTime,
          people: form.people,
          ingredients: form.ingredients,
          cuisine: form.cuisine,
          fitnessGoal: form.fitnessGoal,
          breakfast: form.breakfast,
          lunch: form.lunch,
          dinner: form.dinner,
          allergies: form.allergies,
        }),
      });

      const rawText = await res.text();
      console.log('[CookSmart] Raw response:', rawText);

      if (!rawText || rawText.trim().length === 0) {
        throw new Error('Server returned an empty response. Please try again.');
      }

      let data;
      try {
        data = JSON.parse(rawText);
      } catch {
        throw new Error(`Server returned invalid data. Raw response: ${rawText.substring(0, 200)}`);
      }

      if (!res.ok) {
        throw new Error(data.error || (data.details && data.details.join(', ')) || 'Failed to generate plan');
      }

      if (!data.success) {
        throw new Error(data.error || 'Failed to generate plan');
      }

      navigate('/results', { state: { plan: data.data } });
    } catch (err) {
      setErrors({ submit: err.message });
    } finally {
      setLoading(false);
    }
  }

  function PillSelect({ label, options, value, onChange, error, type = 'text' }) {
    return (
      <div>
        <label className="block text-sm text-gray-300 mb-2">{label}</label>
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => {
            const val = typeof opt === 'string' ? opt : opt.value;
            const display = typeof opt === 'string' ? opt.charAt(0).toUpperCase() + opt.slice(1) : opt.label;
            const desc = typeof opt === 'string' ? '' : opt.desc || '';
            const isSelected = value === val;
            return (
              <motion.button
                type="button"
                key={val}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onChange(val)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20'
                }`}
              >
                {display}
                {desc && <span className="block text-xs opacity-60">{desc}</span>}
              </motion.button>
            );
          })}
        </div>
        {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse-glow" />
          <div className="relative w-20 h-20 rounded-full glass flex items-center justify-center">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
              <Sparkles className="w-8 h-8 text-emerald-400" />
            </motion.div>
          </div>
        </div>
        <motion.p
          className="text-lg text-gray-300"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Cooking up your personalized meal plan...
        </motion.p>
        <div className="mt-6 w-48 h-1 rounded-full bg-white/5 overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Dashboard
        </button>

        <div className="glass rounded-2xl p-6 sm:p-8 glow">
          <h1 className="text-2xl font-bold mb-1 gradient-text">Create Meal Plan</h1>
          <p className="text-gray-400 text-sm mb-8">Fill in your preferences below</p>

          {errors.submit && (
            <div className="mb-6 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <PillSelect label="Diet Type" options={DIET_OPTIONS} value={form.diet} onChange={(v) => update('diet', v)} error={errors.diet} />

            <PillSelect label="Budget" options={BUDGET_OPTIONS} value={form.budget} onChange={(v) => update('budget', v)} error={errors.budget} />

            <PillSelect label="Cooking Time" options={TIME_OPTIONS} value={form.cookingTime} onChange={(v) => update('cookingTime', v)} error={errors.cookingTime} />

            <PillSelect label="Cuisine" options={CUISINE_OPTIONS} value={form.cuisine} onChange={(v) => update('cuisine', v)} error={errors.cuisine} />

            <PillSelect label="Fitness Goal" options={FITNESS_OPTIONS} value={form.fitnessGoal} onChange={(v) => update('fitnessGoal', v)} error={errors.fitnessGoal} />

            <div>
              <label className="block text-sm text-gray-300 mb-2">Number of People</label>
              <select
                value={form.people}
                onChange={(e) => update('people', Number(e.target.value))}
                className="w-full sm:w-32 bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500/50"
              >
                {PEOPLE_OPTIONS.map((n) => (
                  <option key={n} value={n} className="bg-gray-900">{n} {n === 1 ? 'Person' : 'People'}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Available Ingredients <span className="text-gray-500">(optional)</span></label>
              <textarea
                value={form.ingredients}
                onChange={(e) => update('ingredients', e.target.value)}
                rows={2}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50 resize-none"
                placeholder="e.g., chicken breast, rice, bell peppers, onions..."
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Allergies / Dietary Restrictions <span className="text-gray-500">(optional)</span></label>
              <input
                type="text"
                value={form.allergies}
                onChange={(e) => update('allergies', e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500/50"
                placeholder="e.g., nuts, dairy, gluten..."
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-2">Meals Needed</label>
              <div className="flex flex-wrap gap-3">
                {['breakfast', 'lunch', 'dinner'].map((meal) => (
                  <motion.button
                    type="button"
                    key={meal}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => update(meal, !form[meal])}
                    className={`px-5 py-2.5 rounded-lg text-sm font-medium capitalize transition-all ${
                      form[meal]
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-white/5 text-gray-400 border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {meal}
                  </motion.button>
                ))}
              </div>
              {errors.meals && <p className="text-red-400 text-xs mt-1">{errors.meals}</p>}
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl px-6 py-3 text-lg glow mt-8"
            >
              Generate Meal Plan
              <Sparkles className="w-5 h-5" />
            </motion.button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
