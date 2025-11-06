import React, { useState } from 'react';
import { QuizGroup, User } from '../types';

interface QuizScreenProps {
  quizGroups: QuizGroup[];
  user: User;
  users: User[];
  onQuizComplete: (newPoints: number, correctAnswers: number) => void;
  onBack: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ quizGroups, user, users, onQuizComplete, onBack }) => {
  const [selectedGroup, setSelectedGroup] = useState<QuizGroup | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = selectedGroup?.questions[currentQuestionIndex];
  const progress = selectedGroup ? ((currentQuestionIndex + 1) / selectedGroup.questions.length) * 100 : 0;

  const handleAnswer = (answerIndex: number) => {
    if (selectedAnswer !== null) return;

    setSelectedAnswer(answerIndex);
    setShowResult(true);

    if (answerIndex === currentQuestion?.correctAnswerIndex) {
      setScore(s => s + 1);
      setEarnedPoints(p => p + (currentQuestion?.points || 10));
    }
  };

  const handleNext = () => {
    setShowResult(false);
    setSelectedAnswer(null);

    if (currentQuestionIndex < (selectedGroup?.questions.length ?? 0) - 1) {
      setCurrentQuestionIndex(i => i + 1);
    } else {
      setIsFinished(true);
      onQuizComplete(earnedPoints, score);
    }
  };
  
  const resetQuiz = () => {
    setSelectedGroup(null);
    setCurrentQuestionIndex(0);
    setScore(0);
    setEarnedPoints(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsFinished(false);
  }

  const handleBack = () => {
    if (selectedGroup) {
      resetQuiz();
    } else {
      onBack();
    }
  }

  if (isFinished && selectedGroup) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4 text-center">
        <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/50">
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500 mb-4">結果発表！</h2>
          <p className="text-xl text-slate-700 mb-2">
            {selectedGroup.questions.length}問中 <span className="font-bold text-3xl text-blue-600">{score}</span> 問正解！
          </p>
          <p className="text-xl text-slate-700 mb-8">
            <span className="font-bold text-3xl text-green-600">{earnedPoints}</span> ポイント獲得！
          </p>
          <button onClick={resetQuiz} className="w-full px-6 py-3 bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
            他の問題に挑戦する
          </button>
        </div>
      </div>
    );
  }

  if (selectedGroup && currentQuestion) {
    return (
      <div className="w-full max-w-2xl mx-auto p-4">
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/50">
           <div className="w-full bg-slate-200 rounded-full h-2.5 mb-4">
             <div className="bg-gradient-to-r from-sky-400 to-blue-500 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
           </div>
          <p className="text-lg font-semibold text-slate-500 mb-4 text-right">
            問題 {currentQuestionIndex + 1} / {selectedGroup.questions.length}
          </p>
          <div className="bg-slate-100/70 rounded-lg p-6 mb-6 min-h-[120px] flex items-center justify-center">
            <p className="text-2xl font-bold text-slate-800 text-center">{currentQuestion.text}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((option, index) => {
              let buttonClass = 'bg-white hover:bg-sky-100/70 text-sky-700 border-sky-300';
              if (showResult) {
                if (index === currentQuestion.correctAnswerIndex) {
                  buttonClass = 'bg-green-500 text-white border-green-600 animate-pulse';
                } else if (index === selectedAnswer) {
                  buttonClass = 'bg-red-500 text-white border-red-600';
                } else {
                  buttonClass = 'bg-slate-300 text-slate-600 border-slate-400 opacity-70';
                }
              }
              return (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={selectedAnswer !== null}
                  className={`p-4 sm:p-5 text-lg sm:text-xl font-bold rounded-lg shadow-md transition-all duration-200 border-2 ${buttonClass} ${selectedAnswer === null ? 'transform hover:scale-105' : ''}`}
                >
                  {option}
                </button>
              );
            })}
          </div>
          {showResult && (
            <div className="mt-8 text-center">
              <button onClick={handleNext} className="w-full px-6 py-3 bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5">
                {currentQuestionIndex === selectedGroup.questions.length -1 ? '結果を見る' : '次の問題へ'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <h2 className="text-4xl font-bold text-center mb-8 text-slate-800">問題を選ぼう！</h2>
      <div className="space-y-4">
        {quizGroups.map(group => {
          const creator = users.find(u => u.id === group.creatorId);
          return (
            <button
              key={group.id}
              onClick={() => setSelectedGroup(group)}
              className="w-full text-left p-6 bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-xl hover:bg-indigo-50/50 transition-all duration-300 flex justify-between items-center border border-white/50 transform hover:-translate-y-1"
            >
              <div>
                <h3 className="text-xl font-bold text-indigo-700">{group.title}</h3>
                <p className="text-slate-500 font-semibold">{group.questions.length} 問</p>
                {creator && <p className="text-sm text-slate-400 mt-1">作成者: {creator.nickname}</p>}
              </div>
              <span className="text-3xl font-bold text-indigo-300">›</span>
            </button>
          )
        })}
      </div>
    </div>
  );
};

export default QuizScreen;