import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { useTasks } from '../contexts/TaskContext';
import Navigation from '../components/Navigation';
import DailyMissionCard from '../components/DailyMissionCard';
import TaskCard from '../components/TaskCard';
import { Home, Target, BookOpen, Users, Trophy, Coins } from 'lucide-react';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser } = useUser();
  const { dailyMissions, tasks, getTasksByGrade } = useTasks();

  useEffect(() => {
    if (!currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  if (!currentUser) {
    return null;
  }

  const userTasks = getTasksByGrade(currentUser.grade);
  const availableTasks = userTasks.filter(task => !currentUser.completedTasks.includes(task.id));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="text-6xl mb-4">{currentUser.avatar}</div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Welcome back, {currentUser.name}! 👋
          </h1>
          <p className="text-white/80 text-lg">
            Ready for another amazing day of learning and fun?
          </p>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl mb-2">🪙</div>
            <div className="text-2xl font-bold text-white">{currentUser.coins}</div>
            <div className="text-white/70 text-sm">Coins</div>
          </div>
          
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl mb-2">🔥</div>
            <div className="text-2xl font-bold text-white">{currentUser.dailyStreak}</div>
            <div className="text-white/70 text-sm">Day Streak</div>
          </div>
          
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl mb-2">✅</div>
            <div className="text-2xl font-bold text-white">{currentUser.completedTasks.length}</div>
            <div className="text-white/70 text-sm">Tasks Done</div>
          </div>
          
          <div className="glass rounded-2xl p-4 text-center">
            <div className="text-2xl mb-2">📚</div>
            <div className="text-2xl font-bold text-white">{currentUser.completedModules.length}</div>
            <div className="text-white/70 text-sm">Modules</div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          <button
            onClick={() => navigate('/tasks')}
            className="glass rounded-2xl p-6 text-center hover:bg-white/30 transition-all duration-300"
          >
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-xl font-bold text-white mb-2">Tasks</h3>
            <p className="text-white/80 text-sm">Fun activities to do!</p>
          </button>

          <button
            onClick={() => navigate('/learning')}
            className="glass rounded-2xl p-6 text-center hover:bg-white/30 transition-all duration-300"
          >
            <div className="text-4xl mb-3">📚</div>
            <h3 className="text-xl font-bold text-white mb-2">Learn</h3>
            <p className="text-white/80 text-sm">Discover new things!</p>
          </button>

          <button
            onClick={() => navigate('/friends')}
            className="glass rounded-2xl p-6 text-center hover:bg-white/30 transition-all duration-300"
          >
            <div className="text-4xl mb-3">🤝</div>
            <h3 className="text-xl font-bold text-white mb-2">Friends</h3>
            <p className="text-white/80 text-sm">Connect with others!</p>
          </button>

          <button
            onClick={() => navigate('/profile')}
            className="glass rounded-2xl p-6 text-center hover:bg-white/30 transition-all duration-300"
          >
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-xl font-bold text-white mb-2">Profile</h3>
            <p className="text-white/80 text-sm">See your progress!</p>
          </button>
        </motion.div>

        {/* Daily Missions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <Target className="mr-2" />
            Today's Missions
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {dailyMissions.map((mission) => (
              <DailyMissionCard key={mission.id} mission={mission} />
            ))}
          </div>
        </motion.div>

        {/* Quick Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-2xl font-bold text-white mb-4 flex items-center">
            <BookOpen className="mr-2" />
            Quick Tasks
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableTasks.slice(0, 6).map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
          {availableTasks.length > 6 && (
            <div className="text-center mt-6">
              <button
                onClick={() => navigate('/tasks')}
                className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 px-6 rounded-xl hover:from-yellow-500 hover:to-orange-600 transition-all duration-300"
              >
                See All Tasks! 🚀
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
