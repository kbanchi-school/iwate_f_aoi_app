import React, { useState } from 'react';
import { QuizGroup, Question, User } from '../types';

interface CreateQuizScreenProps {
  onSaveGroup: (newGroup: QuizGroup) => void;
  onBack: () => void;
  currentUser: User;
}

const CreateQuizScreen: React.FC<CreateQuizScreenProps> = ({ onSaveGroup, onBack, currentUser }) => {
  const [groupTitle, setGroupTitle] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  
  const [currentQuestionText, setCurrentQuestionText] = useState('');
  const [currentOptions, setCurrentOptions] = useState(['', '', '', '']);
  const [currentCorrectIndex, setCurrentCorrectIndex] = useState(0);
  const [currentPoints, setCurrentPoints] = useState(10);
  
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...currentOptions];
    newOptions[index] = value;
    setCurrentOptions(newOptions);
  };
  
  const addQuestion = () => {
    if (!currentQuestionText || currentOptions.some(opt => !opt)) {
      alert('すべての項目を入力してください。');
      return;
    }
    const newQuestion: Question = {
      id: `q${Date.now()}`,
      text: currentQuestionText,
      options: currentOptions,
      correctAnswerIndex: currentCorrectIndex,
      points: currentPoints,
    };
    setQuestions([...questions, newQuestion]);
    
    // Reset form
    setCurrentQuestionText('');
    setCurrentOptions(['', '', '', '']);
    setCurrentCorrectIndex(0);
    setCurrentPoints(10);
  };
  
  const saveGroup = () => {
    if (!groupTitle || questions.length === 0) {
      alert('グループタイトルを入力し、最低1問は問題を作成してください。');
      return;
    }
    const newGroup: QuizGroup = {
      id: `g${Date.now()}`,
      title: groupTitle,
      questions,
      creatorId: currentUser.id,
    };
    onSaveGroup(newGroup);
    onBack();
  };

  const inputStyles = "w-full px-4 py-2 bg-white/80 text-gray-800 border border-slate-300/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";
  const labelStyles = "block text-md font-semibold text-slate-700 mb-2";

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <h2 className="text-5xl font-extrabold text-center mb-8 text-slate-800 drop-shadow-sm">問題作成</h2>
      
      <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 border border-white/50">
        <h3 className="text-2xl font-bold text-slate-700 mb-4">問題グループ</h3>
        <label htmlFor="group-title" className={labelStyles}>グループタイトル</label>
        <input
          id="group-title"
          type="text"
          placeholder="例: 理科クイズ Lv.2"
          value={groupTitle}
          onChange={(e) => setGroupTitle(e.target.value)}
          className={inputStyles}
        />
      </div>

      <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 border border-white/50">
        <h3 className="text-2xl font-bold text-slate-700 mb-4">新しい問題を追加</h3>
        <div className="space-y-4">
          <div>
            <label htmlFor="question-text" className={labelStyles}>問題文</label>
            <textarea
              id="question-text"
              placeholder="例: 日本で一番高い山は何ですか？"
              value={currentQuestionText}
              onChange={(e) => setCurrentQuestionText(e.target.value)}
              className={`${inputStyles} min-h-[80px]`}
            />
          </div>
          
          <div>
            <label className={labelStyles}>選択肢</label>
            <div className="mt-1 space-y-2">
              {currentOptions.map((opt, i) => (
                <input
                  key={i}
                  type="text"
                  placeholder={`選択肢 ${i + 1}`}
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  className={inputStyles}
                />
              ))}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label htmlFor="correct-answer" className={labelStyles}>正解の選択肢</label>
                <select 
                    id="correct-answer"
                    value={currentCorrectIndex} 
                    onChange={(e) => setCurrentCorrectIndex(Number(e.target.value))} 
                    className={inputStyles}
                >
                {currentOptions.map((opt, i) => <option key={i} value={i}>{`選択肢 ${i + 1}${opt ? `: ${opt}`: ''}`}</option>)}
                </select>
            </div>
            
            <div>
                <label htmlFor="points" className={labelStyles}>ポイント</label>
                <input 
                    id="points"
                    type="number" 
                    value={currentPoints} 
                    onChange={e => setCurrentPoints(Number(e.target.value))} 
                    className={inputStyles}
                />
            </div>
          </div>
          <button onClick={addQuestion} className="w-full py-2.5 bg-gradient-to-br from-blue-500 to-sky-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5">この問題を追加</button>
        </div>
      </div>

      <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 mb-6 border border-white/50">
        <h3 className="text-2xl font-bold text-slate-700 mb-4">作成中の問題リスト ({questions.length}問)</h3>
        {questions.length > 0 ? (
            <ul className="list-decimal list-inside space-y-2 text-slate-700">
                {questions.map((q) => (
                    <li key={q.id}>
                        <span className="font-semibold">{q.text}</span>
                        <span className="text-sm text-green-700"> (正解: {q.options[q.correctAnswerIndex]})</span>
                    </li>
                ))}
            </ul>
        ) : (
            <p className="text-slate-500">まだ問題が追加されていません。</p>
        )}
      </div>

      <button onClick={saveGroup} disabled={!groupTitle || questions.length === 0} className="w-full py-3 bg-gradient-to-br from-green-500 to-emerald-600 text-white font-bold text-xl rounded-lg shadow-xl hover:shadow-2xl disabled:from-slate-400 disabled:to-slate-500 disabled:cursor-not-allowed transition-all transform hover:-translate-y-1">
        問題グループを保存
      </button>
    </div>
  );
};

export default CreateQuizScreen;