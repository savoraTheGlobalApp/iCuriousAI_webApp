import React from 'react';
import { motion } from 'framer-motion';
import { DailyMission } from '../types';
import { useTasks } from '../contexts/TaskContext';
import { useUser } from '../contexts/UserContext';
import { CheckCircle, Circle } from 'lucide-react';

interface DailyMissionCardProps {
  mission: DailyMission;
}

const DailyMissionCard: React.FC<DailyMissionCardProps> = ({ mission }) => {
  const { completeDailyMission } = useTasks();
  const { updateCoins } = useUser();

  const handleComplete = () => {
    if (!mission.isCompleted) {
      completeDailyMission(mission.id);
      updateCoins(mission.coinsReward);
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

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`glass rounded-2xl p-6 transition-all duration-300 ${
        mission.isCompleted ? 'opacity-75' : 'hover:bg-white/30'
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-3xl">{getCategoryIcon(mission.category)}</div>
        <button
          onClick={handleComplete}
          disabled={mission.isCompleted}
          className={`p-2 rounded-full transition-all duration-300 ${
            mission.isCompleted
              ? 'text-green-400'
              : 'text-white/60 hover:text-white hover:bg-white/20'
          }`}
        >
          {mission.isCompleted ? (
            <CheckCircle size={24} />
          ) : (
            <Circle size={24} />
          )}
        </button>
      </div>

      <h3 className="text-lg font-bold text-white mb-2">{mission.title}</h3>
      <p className="text-white/80 text-sm mb-4">{mission.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1">
          <span className="text-yellow-400">🪙</span>
          <span className="text-white font-bold">{mission.coinsReward}</span>
        </div>
        
        {mission.isCompleted && (
          <div className="text-green-400 text-sm font-medium">
            Completed! ✅
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default DailyMissionCard;
