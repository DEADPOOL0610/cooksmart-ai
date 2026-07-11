import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ChefHat, Utensils, Clock, Salad, ArrowRight } from 'lucide-react';

const features = [
  { icon: ChefHat, title: 'AI-Powered', desc: 'Smart meal plans tailored to you' },
  { icon: Salad, title: 'Nutrition Focused', desc: 'Balanced meals for your goals' },
  { icon: Clock, title: 'Time Efficient', desc: 'Optimized cooking timelines' },
  { icon: Utensils, title: 'Budget Friendly', desc: 'Cost-effective grocery lists' },
];

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative"
      >
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full glass mb-6"
          >
            <Sparkles className="w-8 h-8 text-emerald-400" />
          </motion.div>
          <h1 className="text-4xl font-bold mb-3">
            Welcome, <span className="gradient-text">{user?.name}</span>
          </h1>
          <p className="text-gray-400 text-lg">Let's create your perfect meal plan for today</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-5 gradient-border"
            >
              <Icon className="w-8 h-8 text-emerald-400 mb-3" />
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-gray-400">{desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/meal-form')}
            className="group relative flex items-center gap-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white font-semibold rounded-xl px-8 py-4 text-lg glow"
          >
            <ChefHat className="w-6 h-6" />
            Create Meal Plan
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  );
}
