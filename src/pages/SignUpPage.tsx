import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { Grade } from '../types';

const SignUpPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const [name, setName] = useState('');
  const [selectedGrade, setSelectedGrade] = useState<Grade>('3');
  const [step, setStep] = useState(1);

  const grades: Grade[] = ['KG', '1', '2', '3', '4', '5', '6', '7', '8'];
  // const avatars = ['🐱', '🦄', '🐼', '🦋', '🐸', '🦁', '🐯', '🐨', '🐵', '🦊'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      login(name.trim(), selectedGrade);
      navigate('/dashboard');
    }
  };

  const nextStep = () => {
    if (name.trim()) {
      setStep(2);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-400 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Join the Adventure!</h1>
          <p className="text-white/80">Let's get to know you better</p>
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-white font-semibold mb-2">
                  What's your name?
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50"
                  required
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">
                  What grade are you in?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {grades.map((grade) => (
                    <button
                      key={grade}
                      type="button"
                      onClick={() => setSelectedGrade(grade)}
                      className={`p-3 rounded-xl font-bold transition-all ${
                        selectedGrade === grade
                          ? 'bg-yellow-400 text-gray-800 shadow-lg'
                          : 'bg-white/20 text-white hover:bg-white/30'
                      }`}
                    >
                      {grade}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={nextStep}
                disabled={!name.trim()}
                className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 px-6 rounded-xl hover:from-yellow-500 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
              >
                Next Step! 🚀
              </button>
            </form>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-white mb-4">
              Welcome, {name}! 🎉
            </h2>
            <p className="text-white/80 mb-6">
              You're all set to start your amazing journey!
            </p>
            
            <div className="mb-6">
              <div className="text-6xl mb-2">🎨</div>
              <p className="text-white/90">
                You'll get a random avatar to start with, and you can change it later!
              </p>
            </div>

            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-3 px-6 rounded-xl hover:from-green-500 hover:to-blue-600 transition-all duration-300"
            >
              Start My Adventure! ✨
            </button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default SignUpPage;
