import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { useTasks } from '../contexts/TaskContext';
import Navigation from '../components/Navigation';
import TaskCard from '../components/TaskCard';
import { Filter, Target } from 'lucide-react';
import { TaskCategory } from '../types';

const TasksPage: React.FC = () => {
  const { currentUser } = useUser();
  const { getTasksByGrade, getTasksByCategory } = useTasks();
  const [selectedCategory, setSelectedCategory] = useState<TaskCategory | 'all'>('all');

  if (!currentUser) return null;

  const allTasks = getTasksByGrade(currentUser.grade);
  const filteredTasks = selectedCategory === 'all' 
    ? allTasks 
    : getTasksByCategory(selectedCategory);

  const categories: { value: TaskCategory | 'all'; label: string; icon: string }[] = [
    { value: 'all', label: 'All Tasks', icon: '🌟' },
    { value: 'creativity', label: 'Creativity', icon: '🎨' },
    { value: 'social', label: 'Social', icon: '🤝' },
    { value: 'kindness', label: 'Kindness', icon: '❤️' },
    { value: 'learning', label: 'Learning', icon: '📚' },
    { value: 'thinking', label: 'Thinking', icon: '🧠' },
    { value: 'purpose', label: 'Purpose', icon: '🎯' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center">
            <Target className="mr-3" />
            Fun Tasks & Activities
          </h1>
          <p className="text-white/80 text-lg">
            Choose from amazing activities that match your grade level!
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex items-center mb-4">
            <Filter className="text-white mr-2" />
            <h2 className="text-xl font-bold text-white">Filter by Category:</h2>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  selectedCategory === category.value
                    ? 'bg-white/30 text-white shadow-lg'
                    : 'bg-white/20 text-white/80 hover:text-white hover:bg-white/30'
                }`}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-medium">{category.label}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Tasks Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {filteredTasks.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎉</div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Amazing job!
              </h3>
              <p className="text-white/80">
                You've completed all tasks in this category. Check back later for new ones!
              </p>
            </div>
          )}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="glass rounded-2xl p-6 max-w-md mx-auto">
            <h3 className="text-xl font-bold text-white mb-4">Your Progress</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-2xl font-bold text-white">
                  {currentUser.completedTasks.length}
                </div>
                <div className="text-white/70 text-sm">Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">
                  {allTasks.length - currentUser.completedTasks.length}
                </div>
                <div className="text-white/70 text-sm">Remaining</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default TasksPage;
