import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Task, LearningModule, DailyMission, Achievement } from '../types';
import { mockTasks, mockLearningModules, mockDailyMissions, mockAchievements } from '../data/mockData';

interface TaskContextType {
  tasks: Task[];
  learningModules: LearningModule[];
  dailyMissions: DailyMission[];
  achievements: Achievement[];
  getTasksByCategory: (category: string) => Task[];
  getTasksByGrade: (grade: string) => Task[];
  getLearningModulesByGrade: (grade: string) => LearningModule[];
  completeDailyMission: (missionId: string) => void;
  getCompletedTasksCount: () => number;
  getCompletedModulesCount: () => number;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [tasks] = useState<Task[]>(mockTasks);
  const [learningModules] = useState<LearningModule[]>(mockLearningModules);
  const [dailyMissions, setDailyMissions] = useState<DailyMission[]>(mockDailyMissions);
  const [achievements] = useState<Achievement[]>(mockAchievements);

  const getTasksByCategory = (category: string): Task[] => {
    return tasks.filter(task => task.category === category);
  };

  const getTasksByGrade = (grade: string): Task[] => {
    return tasks.filter(task => task.gradeLevel.includes(grade as any));
  };

  const getLearningModulesByGrade = (grade: string): LearningModule[] => {
    return learningModules.filter(module => module.gradeLevel.includes(grade as any));
  };

  const completeDailyMission = (missionId: string) => {
    setDailyMissions(prev => 
      prev.map(mission => 
        mission.id === missionId 
          ? { ...mission, isCompleted: true, completedAt: new Date() }
          : mission
      )
    );
  };

  const getCompletedTasksCount = (): number => {
    // This would typically come from user context
    return 0;
  };

  const getCompletedModulesCount = (): number => {
    // This would typically come from user context
    return 0;
  };

  const value: TaskContextType = {
    tasks,
    learningModules,
    dailyMissions,
    achievements,
    getTasksByCategory,
    getTasksByGrade,
    getLearningModulesByGrade,
    completeDailyMission,
    getCompletedTasksCount,
    getCompletedModulesCount,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
