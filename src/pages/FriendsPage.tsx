import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import Navigation from '../components/Navigation';
import { Users, Trophy, UserPlus, Crown, Star } from 'lucide-react';
import { mockFriends } from '../data/mockData';

const FriendsPage: React.FC = () => {
  const { currentUser, addFriend } = useUser();
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'friends'>('leaderboard');

  if (!currentUser) return null;

  // Sort friends by coins for leaderboard
  const sortedFriends = [...mockFriends].sort((a, b) => b.coins - a.coins);
  
  // Add current user to leaderboard
  const leaderboardData = [
    { ...currentUser, isCurrentUser: true },
    ...sortedFriends.map(friend => ({ ...friend, isCurrentUser: false }))
  ].sort((a, b) => b.coins - a.coins);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'text-yellow-400';
      case 2: return 'text-gray-300';
      case 3: return 'text-orange-400';
      default: return 'text-white/60';
    }
  };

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
            <Users className="mr-3" />
            Friends & Leaderboard
          </h1>
          <p className="text-white/80 text-lg">
            Connect with friends and see how everyone is doing!
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="glass rounded-2xl p-2">
            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'leaderboard'
                  ? 'bg-white/30 text-white'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Trophy className="inline mr-2" />
              Leaderboard
            </button>
            <button
              onClick={() => setActiveTab('friends')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === 'friends'
                  ? 'bg-white/30 text-white'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Users className="inline mr-2" />
              My Friends
            </button>
          </div>
        </motion.div>

        {activeTab === 'leaderboard' ? (
          /* Leaderboard */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                🏆 Class Leaderboard
              </h2>
              
              <div className="space-y-4">
                {leaderboardData.map((user, index) => {
                  const rank = index + 1;
                  const isCurrentUser = user.isCurrentUser;
                  
                  return (
                    <motion.div
                      key={user.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 ${
                        isCurrentUser
                          ? 'bg-white/30 border-2 border-yellow-400'
                          : 'bg-white/20 hover:bg-white/30'
                      }`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`text-2xl font-bold ${getRankColor(rank)}`}>
                          {getRankIcon(rank)}
                        </div>
                        <div className="text-3xl">{user.avatar}</div>
                        <div>
                          <div className="text-white font-bold">
                            {user.name}
                            {isCurrentUser && ' (You)'}
                          </div>
                          <div className="text-white/60 text-sm">
                            Grade {user.grade}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-white font-bold text-lg">
                          🪙 {user.coins}
                        </div>
                        {rank <= 3 && (
                          <div className="text-yellow-400 text-sm">
                            {rank === 1 ? 'Champion!' : rank === 2 ? 'Runner-up!' : 'Top 3!'}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-6 text-center">
                <p className="text-white/80 text-sm">
                  💡 Remember: Everyone is special and unique! This is just for fun! 🌟
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Friends List */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl mx-auto"
          >
            <div className="glass rounded-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                🤝 My Friends
              </h2>
              
              {mockFriends.length > 0 ? (
                <div className="space-y-4">
                  {mockFriends.map((friend) => {
                    const isFriend = currentUser.friends.includes(friend.id);
                    
                    return (
                      <motion.div
                        key={friend.id}
                        whileHover={{ scale: 1.02 }}
                        className="flex items-center justify-between p-4 bg-white/20 rounded-xl"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="text-3xl">{friend.avatar}</div>
                          <div>
                            <div className="text-white font-bold">{friend.name}</div>
                            <div className="text-white/60 text-sm">
                              Grade {friend.grade}
                            </div>
                            <div className="flex items-center space-x-1 mt-1">
                              <div className={`w-2 h-2 rounded-full ${
                                friend.isOnline ? 'bg-green-400' : 'bg-gray-400'
                              }`}></div>
                              <span className="text-white/60 text-xs">
                                {friend.isOnline ? 'Online' : 'Offline'}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className="text-white font-bold">
                            🪙 {friend.coins}
                          </div>
                          {isFriend ? (
                            <div className="text-green-400 text-sm">Friend ✓</div>
                          ) : (
                            <button
                              onClick={() => addFriend(friend.id)}
                              className="flex items-center space-x-1 bg-gradient-to-r from-green-400 to-blue-500 text-white px-3 py-1 rounded-lg text-sm hover:from-green-500 hover:to-blue-600 transition-all duration-300"
                            >
                              <UserPlus size={14} />
                              <span>Add</span>
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">🤝</div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    No friends yet
                  </h3>
                  <p className="text-white/80">
                    Start connecting with your classmates!
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Encouragement Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center"
        >
          <div className="glass rounded-2xl p-6 max-w-md mx-auto">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="text-xl font-bold text-white mb-2">
              You're Amazing!
            </h3>
            <p className="text-white/80 text-sm">
              Remember, every child is special and unique. Focus on your own journey and celebrate others' success!
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FriendsPage;
