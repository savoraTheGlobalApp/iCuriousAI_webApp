export type Grade = 'KG' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';

export interface User {
  id: string;
  name: string;
  grade: Grade;
  coins: number;
  avatar: string;
  friends: string[];
  completedTasks: string[];
  completedModules: string[];
  dailyStreak: number;
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  difficulty: 'easy' | 'medium' | 'hard';
  coinsReward: number;
  estimatedTime: number; // in minutes
  gradeLevel: Grade[];
  type: TaskType;
  instructions: string;
  isCompleted?: boolean;
}

export type TaskCategory = 
  | 'creativity' 
  | 'social' 
  | 'learning' 
  | 'purpose' 
  | 'kindness' 
  | 'thinking';

export type TaskType = 
  | 'drawing' 
  | 'story' 
  | 'building' 
  | 'helping' 
  | 'thinking' 
  | 'social' 
  | 'learning';

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  content: string;
  mediaType: 'text' | 'audio' | 'video';
  mediaUrl?: string;
  gradeLevel: Grade[];
  subject: string;
  coinsReward: number;
  questions: Question[];
  isCompleted?: boolean;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Friend {
  id: string;
  name: string;
  grade: Grade;
  coins: number;
  avatar: string;
  isOnline: boolean;
}

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  coinsReward: number;
  isCompleted: boolean;
  completedAt?: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  isUnlocked: boolean;
  unlockedAt?: Date;
  requirement: string;
}
