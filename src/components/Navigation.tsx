import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { Home, Target, BookOpen, Users, Trophy, LogOut, Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const { currentUser, logout } = useUser();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/tasks', icon: Target, label: 'Tasks' },
    { path: '/learning', icon: BookOpen, label: 'Learn' },
    { path: '/friends', icon: Users, label: 'Friends' },
    { path: '/profile', icon: Trophy, label: 'Profile' },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="glass rounded-b-3xl p-4 mb-6">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center space-x-2">
          <div className="text-3xl">🌟</div>
          <span className="text-xl font-bold text-white">iCurious AI</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'bg-white/30 text-white'
                    : 'text-white/80 hover:text-white hover:bg-white/20'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>

        {/* User Info */}
        <div className="hidden md:flex items-center space-x-4">
          <div className="text-right">
            <div className="text-white font-medium">{currentUser?.name}</div>
            <div className="text-white/70 text-sm">Grade {currentUser?.grade}</div>
          </div>
          <div className="text-3xl">{currentUser?.avatar}</div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-red-500/20 text-white hover:bg-red-500/30 transition-all duration-300"
          >
            <LogOut size={16} />
            <span className="text-sm">Logout</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-white p-2"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden mt-4 pt-4 border-t border-white/20"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{currentUser?.avatar}</div>
              <div>
                <div className="text-white font-medium">{currentUser?.name}</div>
                <div className="text-white/70 text-sm">Grade {currentUser?.grade}</div>
              </div>
            </div>
            <div className="text-white font-bold">🪙 {currentUser?.coins}</div>
          </div>
          
          <div className="space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-white/30 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/20'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
            
            <button
              onClick={() => {
                handleLogout();
                setIsMenuOpen(false);
              }}
              className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-red-500/20 text-white hover:bg-red-500/30 transition-all duration-300 w-full"
            >
              <LogOut size={20} />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default Navigation;
