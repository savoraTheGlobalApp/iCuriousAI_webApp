import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Grade } from '../types';
// import { mockUsers } from '../data/mockData';

interface UserContextType {
  currentUser: User | null;
  login: (name: string, grade: Grade) => void;
  logout: () => void;
  updateCoins: (amount: number) => void;
  completeTask: (taskId: string) => void;
  completeModule: (moduleId: string) => void;
  addFriend: (friendId: string) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider: React.FC<UserProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for saved user in localStorage
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (name: string, grade: Grade) => {
    const avatars = ['🐱', '🦄', '🐼', '🦋', '🐸', '🦁', '🐯', '🐨', '🐵', '🦊'];
    const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
    
    const newUser: User = {
      id: Date.now().toString(),
      name,
      grade,
      coins: 100, // Starting coins
      avatar: randomAvatar,
      friends: [],
      completedTasks: [],
      completedModules: [],
      dailyStreak: 0,
      createdAt: new Date(),
    };

    setCurrentUser(newUser);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
  };

  const updateCoins = (amount: number) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, coins: currentUser.coins + amount };
      setCurrentUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  const completeTask = (taskId: string) => {
    if (currentUser && !currentUser.completedTasks.includes(taskId)) {
      const updatedUser = {
        ...currentUser,
        completedTasks: [...currentUser.completedTasks, taskId],
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  const completeModule = (moduleId: string) => {
    if (currentUser && !currentUser.completedModules.includes(moduleId)) {
      const updatedUser = {
        ...currentUser,
        completedModules: [...currentUser.completedModules, moduleId],
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  const addFriend = (friendId: string) => {
    if (currentUser && !currentUser.friends.includes(friendId)) {
      const updatedUser = {
        ...currentUser,
        friends: [...currentUser.friends, friendId],
      };
      setCurrentUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    }
  };

  const value: UserContextType = {
    currentUser,
    login,
    logout,
    updateCoins,
    completeTask,
    completeModule,
    addFriend,
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
};
