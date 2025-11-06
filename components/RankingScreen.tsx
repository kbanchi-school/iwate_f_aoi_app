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
  
  const sessionRandomFactors = useMemo(() => {
    const factors = new Map<string, { daily: number, weekly: number }>();
    users.forEach(user => {
        // Generate consistent "random" factors based on user ID for session stability
        const dailySeed = user.id.charCodeAt(user.id.length - 1) % 100 / 100;
        const weeklySeed = user.id.length > 1 ? (user.id.charCodeAt(user.id.length - 2) % 100 / 100) : dailySeed;
        factors.set(user.id, {
            daily: dailySeed * 0.15 + 0.05, // 5% to 20% of total score
            weekly: weeklySeed * 0.4 + 0.2, // 20% to 60% of total score
        });
    });
    return factors;
  }, [users]);

  const getScoreForUser = (user: User, tab: RankingTab) => {
     switch(tab) {
        case 'デイリー':
            return Math.floor(user.correctAnswers * (sessionRandomFactors.get(user.id)?.daily ?? 0.1));
        case '週間':
            return Math.floor(user.correctAnswers * (sessionRandomFactors.get(user.id)?.weekly ?? 0.3));
        default:
            return user.correctAnswers;
     }
  }

  const sortedUsers = useMemo(() => {
    const students = users.filter(user => !user.isTeacher);
    
    let rankedStudents: User[];

    if (activeTab === 'デイリー' || activeTab === '週間') {
        rankedStudents = students; // Daily/Weekly is across all school
    } else if (activeTab === '学級') {
        rankedStudents = students.filter(student => student.className === currentUser.className);
    } else { // '全校'
        rankedStudents = students;
    }

    return [...rankedStudents]
      .sort((a, b) => getScoreForUser(b, activeTab) - getScoreForUser(a, activeTab))
      .slice(0, 15);
  }, [users, activeTab, currentUser.className, getScoreForUser]);


  const getRankingTitle = () => {
    switch(activeTab) {
      case 'デイリー':
        const today = new Date();
        return `(${today.getMonth() + 1}月${today.getDate()}日のランキング)`;
      case '週間':
        const today_w = new Date();
        const dayOfWeek = today_w.getDay(); // Sun:0, Mon:1
        const diff = dayOfWeek === 0 ? 6 : dayOfWeek - 1; // Mon is start of week
        const startOfWeek = new Date(today_w);
        startOfWeek.setDate(today_w.getDate() - diff);
        
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);

        const format = (date: Date) => `${date.getMonth() + 1}月${date.getDate()}日`;
        return `(${format(startOfWeek)}〜${format(endOfWeek)})`;
      default:
        return '';
    }
  };


  const renderRank = (rank: number) => {
    if (rank === 1) return <TrophyIcon className="w-9 h-9 text-yellow-400 drop-shadow-lg" />;
    if (rank === 2) return <TrophyIcon className="w-9 h-9 text-gray-400 drop-shadow-lg" />;
    if (rank === 3) return <TrophyIcon className="w-9 h-9 text-yellow-600 drop-shadow-lg" />;
    return <span className="text-2xl font-bold text-slate-500">{rank}</span>;
  };
  
  const rankingTitle = getRankingTitle();

  return (
    <div className="w-full max-w-3xl mx-auto p-4">
      <h2 className={`text-5xl font-extrabold text-center text-slate-800 drop-shadow-sm ${rankingTitle ? 'mb-1' : 'mb-6'}`}>ランキング</h2>
      {rankingTitle && <p className="text-center text-slate-600 font-semibold mb-6 text-lg">{rankingTitle}</p>}


      <div className="mb-8 flex justify-center bg-white/50 backdrop-blur-sm rounded-xl p-1 shadow-inner">
        {(['デイリー', '週間', '学級', '全校'] as RankingTab[]).map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-3 sm:px-6 text-base sm:text-lg font-semibold transition-all duration-300 rounded-lg flex-1 ${activeTab === tab ? 'bg-white shadow-md text-amber-600' : 'text-slate-500'}`}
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
                <div className="ml-4 flex-grow truncate">
                    <p className="text-lg font-semibold text-slate-800 truncate">{user.nickname}</p>
                    {user.className && <p className="text-sm text-slate-500 truncate">{user.className}</p>}
                </div>
              </div>
              <div className="text-right flex-shrink-0 ml-2">
                <p className="text-xl font-bold text-blue-600">{getScoreForUser(user, activeTab)}</p>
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