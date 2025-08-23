import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useUser } from '../contexts/UserContext';
import { useTasks } from '../contexts/TaskContext';
import Navigation from '../components/Navigation';
import { BookOpen, Play, CheckCircle, Award } from 'lucide-react';
import { LearningModule, Question } from '../types';

const LearningPage: React.FC = () => {
  const { currentUser, completeModule, updateCoins } = useUser();
  const { getLearningModulesByGrade } = useTasks();
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  if (!currentUser) return null;

  const modules = getLearningModulesByGrade(currentUser.grade);

  const handleStartModule = (module: LearningModule) => {
    setSelectedModule(module);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null || !selectedModule) return;

    const currentQuestion = selectedModule.questions[currentQuestionIndex];
    if (selectedAnswer === currentQuestion.correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestionIndex < selectedModule.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
    }
  };

  const handleCompleteModule = () => {
    if (selectedModule && !currentUser.completedModules.includes(selectedModule.id)) {
      completeModule(selectedModule.id);
      updateCoins(selectedModule.coinsReward);
    }
    setSelectedModule(null);
  };

  const getSubjectIcon = (subject: string) => {
    switch (subject.toLowerCase()) {
      case 'science': return '🔬';
      case 'math': return '📐';
      case 'language arts': return '📖';
      case 'history': return '🏛️';
      case 'geography': return '🌍';
      default: return '📚';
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
            <BookOpen className="mr-3" />
            Learning Adventures
          </h1>
          <p className="text-white/80 text-lg">
            Discover amazing new things and test your knowledge!
          </p>
        </motion.div>

        {!selectedModule ? (
          /* Modules List */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {modules.map((module) => {
              const isCompleted = currentUser.completedModules.includes(module.id);
              return (
                <motion.div
                  key={module.id}
                  whileHover={{ scale: 1.02 }}
                  className={`glass rounded-2xl p-6 transition-all duration-300 ${
                    isCompleted ? 'opacity-75' : 'hover:bg-white/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{getSubjectIcon(module.subject)}</div>
                    {isCompleted && (
                      <div className="text-green-400">
                        <CheckCircle size={24} />
                      </div>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{module.title}</h3>
                  <p className="text-white/80 text-sm mb-4">{module.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <span className="text-yellow-400">🪙</span>
                      <span className="text-white font-bold">{module.coinsReward}</span>
                    </div>
                    <div className="text-white/60 text-sm">
                      {module.questions.length} questions
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="px-2 py-1 bg-white/20 rounded-full text-white text-xs">
                      {module.subject}
                    </span>
                    
                    {!isCompleted && (
                      <button
                        onClick={() => handleStartModule(module)}
                        className="flex items-center space-x-2 bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-xl hover:from-green-500 hover:to-blue-600 transition-all duration-300"
                      >
                        <Play size={16} />
                        <span>Start</span>
                      </button>
                    )}
                    
                    {isCompleted && (
                      <div className="text-green-400 text-sm font-medium">
                        Completed! ✅
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          /* Quiz Interface */
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto"
          >
            {!showResult ? (
              /* Question */
              <div className="glass rounded-2xl p-8">
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-white mb-2">
                    {selectedModule.title}
                  </h2>
                  <p className="text-white/80">
                    Question {currentQuestionIndex + 1} of {selectedModule.questions.length}
                  </p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-4">
                    {selectedModule.questions[currentQuestionIndex].question}
                  </h3>
                  
                  <div className="space-y-3">
                    {selectedModule.questions[currentQuestionIndex].options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        className={`w-full text-left p-4 rounded-xl transition-all duration-300 ${
                          selectedAnswer === index
                            ? 'bg-white/30 text-white border-2 border-white'
                            : 'bg-white/20 text-white/80 hover:bg-white/30'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="text-center">
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedAnswer === null}
                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 px-8 rounded-xl hover:from-yellow-500 hover:to-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                  >
                    Submit Answer
                  </button>
                </div>
              </div>
            ) : (
              /* Results */
              <div className="glass rounded-2xl p-8 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-bold text-white mb-4">Quiz Complete!</h2>
                
                <div className="mb-6">
                  <div className="text-4xl font-bold text-white mb-2">
                    {score}/{selectedModule.questions.length}
                  </div>
                  <div className="text-white/80">
                    {score === selectedModule.questions.length ? 'Perfect Score! 🌟' : 'Great Job!'}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center justify-center space-x-2 mb-2">
                    <span className="text-yellow-400">🪙</span>
                    <span className="text-white font-bold">{selectedModule.coinsReward}</span>
                    <span className="text-white/80">coins earned!</span>
                  </div>
                </div>

                <button
                  onClick={handleCompleteModule}
                  className="bg-gradient-to-r from-green-400 to-blue-500 text-white font-bold py-3 px-8 rounded-xl hover:from-green-500 hover:to-blue-600 transition-all duration-300"
                >
                  Continue Learning!
                </button>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LearningPage;
