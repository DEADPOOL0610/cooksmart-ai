import { motion } from 'framer-motion';
import { ChefHat, Utensils, Sparkles } from 'lucide-react';

const items = [
  { Icon: ChefHat, text: 'Planning your meals...', delay: 0 },
  { Icon: Utensils, text: 'Calculating nutrition...', delay: 1.5 },
  { Icon: Sparkles, text: 'Preparing grocery list...', delay: 3 },
];

export default function LoadingSpinner({ message = 'Generating your meal plan...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative mb-8">
        <motion.div
          className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="relative w-20 h-20 rounded-full glass flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          >
            <ChefHat className="w-8 h-8 text-emerald-400" />
          </motion.div>
        </div>
      </div>

      <motion.p
        className="text-lg text-gray-300 mb-8"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {message}
      </motion.p>

      <div className="space-y-4 w-72">
        {items.map(({ Icon, text, delay }) => (
          <motion.div
            key={text}
            className="flex items-center gap-3 glass rounded-lg px-4 py-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay, duration: 0.5 }}
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, delay }}
            >
              <Icon className="w-4 h-4 text-emerald-400" />
            </motion.div>
            <span className="text-sm text-gray-400">{text}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
