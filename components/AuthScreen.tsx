import React, { useState } from 'react';
import { INITIAL_STUDENT_USER, INITIAL_TEACHER_USER } from '../constants';
import { User } from '../types';
import AvatarDisplay from './AvatarDisplay';

interface AuthScreenProps {
  onLogin: (email: string, password: string) => void;
  onRegister: (email: string, password: string, nickname: string) => void;
  isPresentationMode: boolean;
  setIsPresentationMode: (isPresentationMode: boolean) => void;
  onPresentationLogin: (user: User) => void;
  allUsers: User[];
}

type AuthTab = 'login' | 'register';

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin, onRegister, isPresentationMode, setIsPresentationMode, onPresentationLogin, allUsers }) => {
  const [activeTab, setActiveTab] = useState<AuthTab>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nickname, setNickname] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'login') {
      onLogin(email, password);
    } else {
      onRegister(email, password, nickname);
    }
  };

  const inputStyle = "w-full px-4 py-3 bg-white/80 text-gray-800 border border-slate-300/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";
  const buttonStyle = "w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg";

  if (isPresentationMode) {
    const studentUser = allUsers.find(u => u.id === INITIAL_STUDENT_USER.id) || INITIAL_STUDENT_USER;
    const teacherUser = allUsers.find(u => u.id === INITIAL_TEACHER_USER.id) || INITIAL_TEACHER_USER;
    
    return (
      <div className="w-full max-w-md mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
        <div className="w-full bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/50 animate-fade-in-up">
          <header className="w-full text-center mb-8">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 drop-shadow-sm">
              プレゼンテーションモード
            </h1>
            <p className="text-slate-600 mt-2">デモを行うユーザーを選んでください</p>
          </header>
          <div className="space-y-4">
            <button 
              onClick={() => onPresentationLogin(studentUser)} 
              className="w-full flex items-center p-4 bg-white/80 rounded-xl shadow-md hover:shadow-lg hover:bg-white transition-all duration-300 transform hover:-translate-y-1 border border-white"
            >
              <AvatarDisplay avatarId={studentUser.avatarId} accessoryIds={studentUser.accessoryIds} className="w-16 h-16 flex-shrink-0" />
              <div className="ml-4 text-left">
                <p className="text-xl font-bold text-slate-800">{studentUser.nickname}</p>
                <p className="text-md text-slate-500">生徒</p>
              </div>
            </button>
            <button 
              onClick={() => onPresentationLogin(teacherUser)} 
              className="w-full flex items-center p-4 bg-white/80 rounded-xl shadow-md hover:shadow-lg hover:bg-white transition-all duration-300 transform hover:-translate-y-1 border border-white"
            >
              <AvatarDisplay avatarId={teacherUser.avatarId} accessoryIds={teacherUser.accessoryIds} className="w-16 h-16 flex-shrink-0" />
              <div className="ml-4 text-left">
                <p className="text-xl font-bold text-slate-800">{teacherUser.nickname}</p>
                <p className="text-md text-slate-500">先生</p>
              </div>
            </button>
          </div>
          <button onClick={() => setIsPresentationMode(false)} className="w-full text-center mt-8 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
            通常モードに戻る
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-4 flex flex-col items-center justify-center min-h-screen">
      <div className="w-full bg-white/70 backdrop-blur-lg rounded-2xl shadow-xl p-8 border border-white/50 animate-fade-in-up">
        <header className="w-full text-center mb-6">
          <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 drop-shadow-sm">
            クイズるんるんアプリへようこそ！
          </h1>
        </header>

        <div className="mb-6 flex justify-center bg-slate-200/50 backdrop-blur-sm rounded-xl p-1 shadow-inner">
          <button 
            onClick={() => setActiveTab('login')}
            className={`px-6 py-2.5 text-md font-semibold transition-all duration-300 rounded-lg w-1/2 ${activeTab === 'login' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500'}`}
          >
            ログイン
          </button>
          <button 
            onClick={() => setActiveTab('register')}
            className={`px-6 py-2.5 text-md font-semibold transition-all duration-300 rounded-lg w-1/2 ${activeTab === 'register' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500'}`}
          >
            新規登録
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {activeTab === 'register' && (
            <div>
              <label className="sr-only" htmlFor="nickname">ニックネーム</label>
              <input 
                id="nickname"
                type="text" 
                value={nickname} 
                onChange={e => setNickname(e.target.value)}
                placeholder="ニックネーム"
                className={inputStyle}
                required 
              />
            </div>
          )}
          <div>
            <label className="sr-only" htmlFor="email">メールアドレス</label>
            <input 
              id="email"
              type="email" 
              value={email} 
              onChange={e => setEmail(e.target.value)}
              placeholder="メールアドレス"
              className={inputStyle}
              required 
            />
          </div>
          <div>
            <label className="sr-only" htmlFor="password">パスワード</label>
            <input 
              id="password"
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)}
              placeholder="パスワード"
              className={inputStyle}
              required 
            />
          </div>
          
          <button type="submit" className={buttonStyle}>
            {activeTab === 'login' ? 'ログイン' : '登録する'}
          </button>
        </form>
        <button onClick={() => setIsPresentationMode(true)} className="w-full text-center mt-6 text-sm text-slate-500 hover:text-indigo-600 transition-colors">
          プレゼンテーションモードに切り替える
        </button>
      </div>
    </div>
  );
};

export default AuthScreen;