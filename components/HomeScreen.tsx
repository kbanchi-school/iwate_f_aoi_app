import React from 'react';
import { User, View } from '../types';
import { QuestionIcon, RankingIcon, ShopIcon, PlusCircleIcon, UserIcon, CoinIcon } from './Icons';
import AvatarDisplay from './AvatarDisplay';

interface HomeScreenProps {
  user: User;
  setView: (view: View) => void;
  onMyPageOpen: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ user, setView, onMyPageOpen }) => {
  
  const menuItems = [
    { name: '問題に挑戦', icon: QuestionIcon, view: 'quiz', gradient: 'from-sky-400 to-blue-600' },
    { name: 'ランキング', icon: RankingIcon, view: 'ranking', gradient: 'from-green-400 to-emerald-600' },
    { name: 'ショップ', icon: ShopIcon, view: 'shop', gradient: 'from-amber-400 to-orange-600' },
  ];
  
  if (user.isTeacher) {
    menuItems.push({ name: '問題作成', icon: PlusCircleIcon, view: 'createQuiz', gradient: 'from-purple-500 to-indigo-700' });
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-4 flex flex-col items-center space-y-8">
      <header className="w-full text-center pt-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 drop-shadow-sm">
          みんなで楽しいクイズるんるんアプリ
        </h1>
      </header>
      
      <div className="w-full max-w-lg bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg shadow-indigo-200/50 p-6 flex items-center justify-between border border-white/50">
        <div className="flex items-center space-x-4">
          <AvatarDisplay avatarId={user.avatarId} accessoryIds={user.accessoryIds} className="w-20 h-20 drop-shadow-md" />
          <div>
            <p className="text-2xl font-bold text-slate-800">{user.nickname}</p>
            <div className="flex items-center mt-1">
              <CoinIcon className="w-6 h-6 text-yellow-500" />
              <p className="text-xl font-semibold text-slate-600 ml-2">{user.points} P</p>
            </div>
          </div>
        </div>
        <button onClick={onMyPageOpen} className="p-3 bg-white/80 rounded-full hover:bg-white transition-all duration-300 shadow-md hover:shadow-lg">
          <UserIcon className="w-7 h-7 text-slate-600" />
        </button>
      </div>

      <main className="w-full max-w-lg grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        {menuItems.map(item => (
          <button 
            key={item.name} 
            onClick={() => setView(item.view as View)}
            className={`flex flex-col items-center justify-center p-6 text-white font-bold rounded-2xl shadow-lg transform hover:-translate-y-1 transition-all duration-300 bg-gradient-to-br ${item.gradient}`}
          >
            <item.icon className="w-14 h-14 mb-2 drop-shadow-lg" />
            <span className="text-xl">{item.name}</span>
          </button>
        ))}
      </main>
    </div>
  );
};

export default HomeScreen;