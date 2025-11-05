import React, { useState, useMemo } from 'react';
import { User } from '../types';
import AvatarDisplay from './AvatarDisplay';
import { TrophyIcon } from './Icons';

interface RankingScreenProps {
  currentUser: User;
  users: User[];
  onBack: () => void;
}

type RankingTab = 'デイリー' | '週間' | '学級' | '全校';

const RankingScreen: React.FC<RankingScreenProps> = ({ currentUser, users, onBack }) => {
  const [activeTab, setActiveTab] = useState<RankingTab>('学級');

  const sortedUsers = useMemo(() => {
    return [...users]
      .sort((a, b) => b.correctAnswers - a.correctAnswers)
      .slice(0, 15);
  }, [users]);

  const renderRank = (rank: number) => {
    if (rank === 1) return <TrophyIcon className="w-9 h-9 text-yellow-400 drop-shadow-lg" />;
    if (rank === 2) return <TrophyIcon className="w-9 h-9 text-gray-400 drop-shadow-lg" />;
    if (rank === 3) return <TrophyIcon className="w-9 h-9 text-yellow-600 drop-shadow-lg" />;
    return <span className="text-2xl font-bold text-slate-500">{rank}</span>;
  };
  
  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <h2 className="text-5xl font-extrabold text-center mb-6 text-slate-800 drop-shadow-sm">ランキング</h2>

      <div className="mb-8 flex justify-center bg-white/50 backdrop-blur-sm rounded-xl p-1 shadow-inner">
        {(['デイリー', '週間', '学級', '全校'] as RankingTab[]).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 sm:px-4 sm:py-2 text-sm sm:text-base font-semibold transition-all duration-300 rounded-lg flex-1 ${activeTab === tab ? 'bg-white shadow-md text-amber-600' : 'text-slate-500'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {sortedUsers.map((user, index) => {
          const rank = index + 1;
          const isCurrentUser = user.id === currentUser.id;

          return (
            <div key={user.id} className={`flex items-center p-3 sm:p-4 rounded-2xl shadow-lg transition-all border ${isCurrentUser ? 'bg-indigo-100/80 border-indigo-400/80' : 'bg-white/70 backdrop-blur-lg border-white/50'}`}>
              <div className="w-12 flex-shrink-0 flex justify-center items-center">
                {renderRank(rank)}
              </div>
              <div className="ml-2 sm:ml-4 flex items-center flex-grow">
                <AvatarDisplay avatarId={user.avatarId} accessoryIds={user.accessoryIds} className="w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 drop-shadow-md" />
                <p className="ml-4 text-lg font-semibold text-slate-800 truncate">{user.nickname}</p>
              </div>
              <div className="text-right flex-shrink-0 ml-2">
                <p className="text-xl font-bold text-blue-600">{user.correctAnswers}</p>
                <p className="text-sm text-slate-500">問正解</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RankingScreen;