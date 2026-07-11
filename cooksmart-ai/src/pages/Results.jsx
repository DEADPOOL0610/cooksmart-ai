import { useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Copy, Sparkles, RefreshCw } from 'lucide-react';
import {
  Sun, CloudSun, Moon, ShoppingCart, Shuffle, Wallet,
  Clock, Heart, Apple, Beef, Fish, Milk, Wheat, Package
} from 'lucide-react';

const MEAL_ICONS = { breakfast: Sun, lunch: CloudSun, dinner: Moon };
const MEAL_COLORS = {
  breakfast: { from: 'from-amber-500/20', to: 'to-orange-500/20', accent: 'text-amber-400', border: 'border-amber-500/30', bg: 'bg-amber-500/10' },
  lunch: { from: 'from-emerald-500/20', to: 'to-teal-500/20', accent: 'text-emerald-400', border: 'border-emerald-500/30', bg: 'bg-emerald-500/10' },
  dinner: { from: 'from-violet-500/20', to: 'to-purple-500/20', accent: 'text-violet-400', border: 'border-violet-500/30', bg: 'bg-violet-500/10' },
};

const CATEGORY_ICONS = {
  produce: Package, dairy: Milk, meat: Beef, pantry: Package, spices: Package, other: Package,
};

function MealCard({ meal, type }) {
  if (!meal) return null;
  const Icon = MEAL_ICONS[type];
  const colors = MEAL_COLORS[type];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass rounded-xl p-5 border ${colors.border} relative overflow-hidden`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${colors.from} ${colors.to} opacity-50`} />
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <div className={`p-2 rounded-lg ${colors.bg}`}>
            <Icon className={`w-5 h-5 ${colors.accent}`} />
          </div>
          <span className={`text-sm font-semibold capitalize ${colors.accent}`}>{type}</span>
        </div>
        <h3 className="text-lg font-bold text-white mb-1">{meal.name}</h3>
        <p className="text-sm text-gray-400 mb-3">{meal.description}</p>
        <div className="flex flex-wrap gap-3 text-xs text-gray-500">
          <span className="flex items-center gap-1">{meal.calories} cal</span>
          <span className="flex items-center gap-1">Protein: {meal.protein}</span>
          <span className="flex items-center gap-1">Prep: {meal.prepTime}</span>
        </div>
        {meal.ingredients?.length > 0 && (
          <div className="mt-3 pt-3 border-t border-white/5">
            <p className="text-xs text-gray-500 mb-1.5">Ingredients:</p>
            <div className="flex flex-wrap gap-1.5">
              {meal.ingredients.map((ing, i) => (
                <span key={i} className="px-2 py-0.5 rounded-full bg-white/5 text-xs text-gray-300">{ing}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function GroceryList({ items }) {
  const [checked, setChecked] = useState({});

  if (!items || items.length === 0) return null;

  const grouped = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  const allChecked = items.every((_, i) => checked[i]);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ShoppingCart className="w-5 h-5 text-emerald-400" />
          <h3 className="font-semibold text-white">Grocery List</h3>
        </div>
        {allChecked && <span className="text-xs text-emerald-400">All checked!</span>}
      </div>
      <div className="space-y-3">
        {Object.entries(grouped).map(([category, catItems]) => (
          <div key={category}>
            <p className="text-xs text-gray-500 capitalize mb-1.5">{category}</p>
            <div className="space-y-1">
              {catItems.map((item, i) => {
                const idx = items.indexOf(item);
                return (
                  <button
                    key={i}
                    onClick={() => setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all ${
                      checked[idx] ? 'bg-emerald-500/5' : 'hover:bg-white/5'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      checked[idx] ? 'bg-emerald-500 border-emerald-500' : 'border-white/20'
                    }`}>
                      {checked[idx] && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className={`text-sm flex-1 ${checked[idx] ? 'line-through text-gray-600' : 'text-gray-300'}`}>
                      {item.item}
                    </span>
                    <span className="text-xs text-gray-500">{item.quantity}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function IngredientSubstitutions({ items }) {
  if (!items || items.length === 0) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Shuffle className="w-5 h-5 text-cyan-400" />
        <h3 className="font-semibold text-white">Ingredient Substitutions</h3>
      </div>
      <div className="space-y-2">
        {items.map((sub, i) => (
          <div key={i} className="p-3 rounded-lg bg-white/5">
            <p className="text-sm text-gray-300">
              <span className="text-gray-400">{sub.ingredient}</span> → <span className="text-cyan-400">{sub.substitution}</span>
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{sub.reason}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BudgetCard({ budget }) {
  if (!budget || !budget.totalEstimate) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Wallet className="w-5 h-5 text-emerald-400" />
        <h3 className="font-semibold text-white">Budget Analysis</h3>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-lg bg-white/5">
          <p className="text-xs text-gray-500">Total Estimate</p>
          <p className="text-lg font-bold gradient-text">{budget.totalEstimate}</p>
        </div>
        <div className="p-3 rounded-lg bg-white/5">
          <p className="text-xs text-gray-500">Per Serving</p>
          <p className="text-lg font-bold text-white">{budget.costPerServing}</p>
        </div>
        {budget.savings && (
          <div className="p-3 rounded-lg bg-white/5">
            <p className="text-xs text-gray-500">Savings</p>
            <p className="text-lg font-bold text-emerald-400">{budget.savings}</p>
          </div>
        )}
        {budget.notes && (
          <div className="p-3 rounded-lg bg-white/5 col-span-2">
            <p className="text-xs text-gray-500 mb-1">Notes</p>
            <p className="text-sm text-gray-300">{budget.notes}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function Timeline({ entries }) {
  if (!entries || entries.length === 0) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-5 h-5 text-cyan-400" />
        <h3 className="font-semibold text-white">Cooking Timeline</h3>
      </div>
      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-emerald-500/50 via-cyan-500/50 to-transparent" />
        <div className="space-y-4">
          {entries.map((entry, i) => (
            <div key={i} className="relative flex gap-4 pl-10">
              <div className={`absolute left-2.5 top-1 w-3 h-3 rounded-full border-2 ${
                entry.meal === 'breakfast' ? 'border-amber-400 bg-amber-500/20' :
                entry.meal === 'lunch' ? 'border-emerald-400 bg-emerald-500/20' :
                'border-violet-400 bg-violet-500/20'
              }`} />
              <div>
                <span className="text-sm font-medium text-white">{entry.time}</span>
                <p className="text-sm text-gray-400">{entry.task}</p>
                <span className="text-xs text-gray-500 capitalize">{entry.meal}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function HealthyTips({ tips }) {
  if (!tips || tips.length === 0) return null;
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="w-5 h-5 text-rose-400" />
        <h3 className="font-semibold text-white">Healthy Tips</h3>
      </div>
      <div className="space-y-2">
        {tips.map((tip, i) => (
          <div key={i} className="flex items-start gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-2 shrink-0" />
            <p className="text-sm text-gray-300">{tip}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const plan = location.state?.plan;
  const [copied, setCopied] = useState(false);

  if (!plan) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="glass rounded-2xl p-8 text-center max-w-md">
          <p className="text-gray-400 mb-4">No meal plan data found.</p>
          <button
            onClick={() => navigate('/meal-form')}
            className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-medium rounded-lg"
          >
            Create a Meal Plan
          </button>
        </div>
      </div>
    );
  }

  function handleCopy() {
    const text = [
      ...(plan.breakfast ? [`Breakfast: ${plan.breakfast.name} (${plan.breakfast.calories} cal)`] : []),
      ...(plan.lunch ? [`Lunch: ${plan.lunch.name} (${plan.lunch.calories} cal)`] : []),
      ...(plan.dinner ? [`Dinner: ${plan.dinner.name} (${plan.dinner.calories} cal)`] : []),
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => navigate('/meal-form')}
            className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> New Plan
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="text-center mb-10">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="inline-flex items-center justify-center w-14 h-14 rounded-full glass mb-4"
          >
            <Sparkles className="w-7 h-7 text-emerald-400" />
          </motion.div>
          <h1 className="text-3xl font-bold gradient-text mb-2">Your Meal Plan</h1>
          <p className="text-gray-400">Here's your personalized meal plan</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          {plan.breakfast && <MealCard meal={plan.breakfast} type="breakfast" />}
          {plan.lunch && <MealCard meal={plan.lunch} type="lunch" />}
          {plan.dinner && <MealCard meal={plan.dinner} type="dinner" />}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <GroceryList items={plan.groceryList} />
          <div className="space-y-4">
            <BudgetCard budget={plan.budgetAnalysis} />
            <IngredientSubstitutions items={plan.ingredientSubstitutions} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <Timeline entries={plan.cookingTimeline} />
          <HealthyTips tips={plan.healthyTips} />
        </div>

        <div className="flex justify-center mt-8">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/meal-form')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl glow"
          >
            <RefreshCw className="w-4 h-4" />
            Generate New Plan
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
