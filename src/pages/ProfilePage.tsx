import React from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { useTasks } from '../contexts/TaskContext';
import Navigation from '../components/Navigation';
import { Trophy, Award, Target, Calendar, Star, Coins } from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { currentUser } = useUser();
  const { achievements, getTasksByGrade } = useTasks();

  if (!currentUser) return null;

  const userTasks = getTasksByGrade(currentUser.grade);
  const completedTasksCount = currentUser.completedTasks.length;
  const totalTasksCount = userTasks.length;
  const completionPercentage = totalTasksCount > 0 ? (completedTasksCount / totalTasksCount) * 100 : 0;

  const unlockedAchievements = achievements.filter(ach => ach.isUnlocked);
  const lockedAchievements = achievements.filter(ach => !ach.isUnlocked);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-8xl mb-4">{currentUser.avatar}</div>
          <h1 className="text-4xl font-bold text-white mb-2">{currentUser.name}</h1>
          <p className="text-white/80 text-lg">Grade {currentUser.grade} • Member since {currentUser.createdAt.toLocaleDateString()}</p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl mb-2">🪙</div>
            <div className="text-2xl font-bold text-white">{currentUser.coins}</div>
            <div className="text-white/70 text-sm">Total Coins</div>
          </div>
          
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-white">{currentUser.dailyStreak}</div>
            <div className="text-white/70 text-sm">Day Streak</div>
          </div>
          
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl mb-2">✅</div>
            <div className="text-2xl font-bold text-white">{completedTasksCount}</div>
            <div className="text-white/70 text-sm">Tasks Completed</div>
          </div>
          
          <div className="glass rounded-2xl p-6 text-center">
            <div className="text-3xl mb-2">📚</div>
            <div className="text-2xl font-bold text-white">{currentUser.completedModules.length}</div>
            <div className="text-white/70 text-sm">Modules Completed</div>
          </div>
        </motion.div>

        {/* Progress Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 gap-8 mb-8"
        >
          {/* Task Progress */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Target className="mr-2" />
              Task Progress
            </h2>
            
            <div className="mb-4">
              <div className="flex justify-between text-white mb-2">
                <span>Overall Progress</span>
                <span>{Math.round(completionPercentage)}%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <div 
                  className="bg-gradient-to-r from-green-400 to-blue-500 h-3 rounded-full transition-all duration-1000"
                  style={{ width: `${completionPercentage}%` }}
                ></div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{completedTasksCount}</div>
                <div className="text-white/70 text-sm">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{totalTasksCount - completedTasksCount}</div>
                <div className="text-white/70 text-sm">Remaining</div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Calendar className="mr-2" />
              Recent Activity
            </h2>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🎯</div>
                <div>
                  <div className="text-white font-medium">Completed a task</div>
                  <div className="text-white/60 text-sm">Today</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">📚</div>
                <div>
                  <div className="text-white font-medium">Finished learning module</div>
                  <div className="text-white/60 text-sm">Yesterday</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🤝</div>
                <div>
                  <div className="text-white font-medium">Made a new friend</div>
                  <div className="text-white/60 text-sm">2 days ago</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold text-white mb-6 text-center flex items-center justify-center">
            <Trophy className="mr-3" />
            Achievements
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                whileHover={{ scale: 1.05 }}
                className={`glass rounded-2xl p-6 text-center transition-all duration-300 ${
                  achievement.isUnlocked ? 'opacity-100' : 'opacity-50'
                }`}
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{achievement.title}</h3>
                <p className="text-white/80 text-sm mb-3">{achievement.description}</p>
                
                {achievement.isUnlocked ? (
                  <div className="text-green-400 text-sm font-medium">
                    Unlocked! ✅
                  </div>
                ) : (
                  <div className="text-white/60 text-xs">
                    {achievement.requirement}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Encouragement Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <div className="glass rounded-2xl p-8 max-w-2xl mx-auto">
            <div className="text-6xl mb-4">🌟</div>
            <h3 className="text-2xl font-bold text-white mb-4">
              You're Doing Amazing!
            </h3>
            <p className="text-white/80 text-lg mb-6">
              Every task you complete, every friend you make, and every new thing you learn makes you even more special!
            </p>
            <div className="text-4xl">🎉 🚀 ✨</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ProfilePage;
