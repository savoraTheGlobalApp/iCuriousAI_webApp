import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
// import { Sparkles, Brain, Heart, Users, Star } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400">
      {/* Floating elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 text-4xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          🌟
        </motion.div>
        <motion.div
          className="absolute top-40 right-20 text-3xl"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          🎨
        </motion.div>
        <motion.div
          className="absolute bottom-40 left-20 text-3xl"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3.5, repeat: Infinity }}
        >
          🚀
        </motion.div>
        <motion.div
          className="absolute bottom-20 right-10 text-4xl"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        >
          🦋
        </motion.div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6">
            iCurious
            <span className="block text-4xl md:text-6xl text-yellow-300">AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            Discover, Create, and Grow with Amazing Adventures!
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-white mb-2">Get Creative</h3>
            <p className="text-white/80">Draw, build, and imagine amazing things!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-4">🧠</div>
            <h3 className="text-xl font-bold text-white mb-2">Learn & Think</h3>
            <p className="text-white/80">Discover new things and solve puzzles!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-white mb-2">Make Friends</h3>
            <p className="text-white/80">Connect with other amazing kids!</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="glass rounded-2xl p-6 text-center"
          >
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-bold text-white mb-2">Earn Rewards</h3>
            <p className="text-white/80">Collect coins and unlock achievements!</p>
          </motion.div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <div className="glass rounded-3xl p-8 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready for an Adventure?
            </h2>
            <p className="text-white/90 mb-8 text-lg">
              Join thousands of kids who are learning, creating, and having fun every day!
            </p>
            <Link
              to="/signup"
              className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 px-8 rounded-full text-xl hover:from-yellow-500 hover:to-orange-600 transform hover:scale-105 transition-all duration-300 shadow-lg"
            >
              Start Your Journey! 🚀
            </Link>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-white/70 text-sm">
            Made with ❤️ for curious minds everywhere
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;
