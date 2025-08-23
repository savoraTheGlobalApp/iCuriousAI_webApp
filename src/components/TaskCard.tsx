import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Task } from '../types';
import { useUser } from '../contexts/UserContext';
import { CheckCircle, Clock, Star, Info } from 'lucide-react';

interface TaskCardProps {
  task: Task;
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const { currentUser, completeTask, updateCoins } = useUser();
  const [showDetails, setShowDetails] = useState(false);

  const isCompleted = currentUser?.completedTasks.includes(task.id);

  const handleComplete = () => {
    if (!isCompleted && currentUser) {
      completeTask(task.id);
      updateCoins(task.coinsReward);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'creativity': return '🎨';
      case 'social': return '🤝';
      case 'kindness': return '❤️';
      case 'learning': return '📚';
      case 'thinking': return '🧠';
      case 'purpose': return '🎯';
      default: return '⭐';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400';
      case 'medium': return 'text-yellow-400';
      case 'hard': return 'text-red-400';
      default: return 'text-white';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`glass rounded-2xl p-6 transition-all duration-300 ${
        isCompleted ? 'opacity-75' : 'hover:bg-white/30'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">{getCategoryIcon(task.category)}</div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="p-1 text-white/60 hover:text-white hover:bg-white/20 rounded-full transition-all duration-300"
          >
            <Info size={16} />
          </button>
          <button
            onClick={handleComplete}
            disabled={isCompleted}
            className={`p-2 rounded-full transition-all duration-300 ${
              isCompleted
                ? 'text-green-400'
                : 'text-white/60 hover:text-white hover:bg-white/20'
            }`}
          >
            <CheckCircle size={20} />
          </button>
        </div>
      </div>

      <h3 className="text-lg font-bold text-white mb-2">{task.title}</h3>
      <p className="text-white/80 text-sm mb-4">{task.description}</p>

      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-1">
          <span className="text-yellow-400">🪙</span>
          <span className="text-white font-bold">{task.coinsReward}</span>
        </div>
        
        <div className="flex items-center space-x-1">
          <Clock size={16} className="text-white/60" />
          <span className="text-white/60 text-sm">{task.estimatedTime}m</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className={`flex items-center space-x-1 ${getDifficultyColor(task.difficulty)}`}>
          <Star size={16} />
          <span className="text-sm font-medium capitalize">{task.difficulty}</span>
        </div>
        
        {isCompleted && (
          <div className="text-green-400 text-sm font-medium">
            Completed! ✅
          </div>
        )}
      </div>

      {/* Task Details */}
      {showDetails && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-white/20"
        >
          <h4 className="text-white font-semibold mb-2">Instructions:</h4>
          <p className="text-white/80 text-sm mb-3">{task.instructions}</p>
          
          <div className="flex flex-wrap gap-2">
            <span className="px-2 py-1 bg-white/20 rounded-full text-white text-xs">
              {task.type}
            </span>
            <span className="px-2 py-1 bg-white/20 rounded-full text-white text-xs">
              {task.category}
            </span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default TaskCard;
