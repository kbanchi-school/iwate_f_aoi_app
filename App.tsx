import React, { useState, useCallback } from 'react';
import { View, User, QuizGroup } from './types';
import { INITIAL_STUDENT_USER, INITIAL_TEACHER_USER, INITIAL_QUIZ_GROUPS, MOCK_USERS, TEACHER_PASSWORD } from './constants';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ShopScreen from './components/ShopScreen';
import RankingScreen from './components/RankingScreen';
import CreateQuizScreen from './components/CreateQuizScreen';
import MyPageModal from './components/MyPageModal';
import PasswordModal from './components/PasswordModal';
import { BackIcon } from './components/Icons';

function App() {
  const [view, setView] = useState<View>('home');
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_STUDENT_USER);
  const [quizGroups, setQuizGroups] = useState<QuizGroup[]>(INITIAL_QUIZ_GROUPS);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  
  const handleUserUpdate = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    setUsers(prevUsers => prevUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
  };
  
  const handleQuizComplete = useCallback((newPoints: number, correctCount: number) => {
    const updatedUser = {
      ...currentUser,
      points: currentUser.points + newPoints,
      correctAnswers: currentUser.correctAnswers + correctCount,
    };
    handleUserUpdate(updatedUser);
  }, [currentUser]);
  
  const handlePurchase = useCallback((itemType: 'avatar' | 'accessory', itemId: string, price: number) => {
    if (currentUser.points < price) {
        alert("ポイントが足りません！");
        return;
    }

    let updatedUser: User;

    if (itemType === 'avatar') {
        updatedUser = {
            ...currentUser,
            points: currentUser.points - price,
            ownedAvatarIds: [...currentUser.ownedAvatarIds, itemId],
        };
    } else {
        updatedUser = {
            ...currentUser,
            points: currentUser.points - price,
            ownedAccessoryIds: [...currentUser.ownedAccessoryIds, itemId],
        };
    }
    handleUserUpdate(updatedUser);
    alert("購入しました！");
  }, [currentUser]);

  const handleSaveQuizGroup = useCallback((newGroup: QuizGroup) => {
    setQuizGroups(prevGroups => [...prevGroups, newGroup]);
    alert("新しい問題グループを作成しました！");
  }, []);
  
  const handleToggleUser = () => {
    if(currentUser.isTeacher){
        if (window.confirm('生徒アカウントに切り替えますか？')) {
            handleUserUpdate(users.find(u => !u.isTeacher) || INITIAL_STUDENT_USER);
        }
    } else {
        setIsPasswordModalOpen(true);
    }
  };

  const handlePasswordSubmit = (password: string) => {
    if (password === TEACHER_PASSWORD) {
        handleUserUpdate(INITIAL_TEACHER_USER);
        setIsPasswordModalOpen(false);
    } else {
        alert('パスワードが違います。');
    }
  };


  const renderContent = () => {
    switch (view) {
      case 'quiz':
        return <QuizScreen quizGroups={quizGroups} user={currentUser} onQuizComplete={handleQuizComplete} onBack={() => setView('home')} />;
      case 'shop':
        return <ShopScreen user={currentUser} onPurchase={handlePurchase} onBack={() => setView('home')} />;
      case 'ranking':
        return <RankingScreen currentUser={currentUser} users={users} onBack={() => setView('home')} />;
      case 'createQuiz':
        return <CreateQuizScreen onSaveGroup={handleSaveQuizGroup} onBack={() => setView('home')} />;
      case 'home':
      default:
        return <HomeScreen user={currentUser} setView={setView} onMyPageOpen={() => setIsMyPageOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-100 font-sans text-slate-800">
        <div className="relative container mx-auto flex flex-col items-center justify-center min-h-screen py-8">
            {view !== 'home' && (
                <button 
                  onClick={() => setView('home')}
                  className="absolute top-5 left-5 p-3 bg-white/60 backdrop-blur-sm rounded-full shadow-md hover:bg-white/80 transition-all z-10"
                >
                    <BackIcon className="w-6 h-6 text-slate-700" />
                </button>
            )}
             <button onClick={handleToggleUser} className="absolute top-5 right-5 px-4 py-2 bg-white/60 backdrop-blur-sm text-slate-700 font-semibold text-sm rounded-full shadow-md hover:bg-white/80 transition-all z-10">
                {currentUser.isTeacher ? '生徒に切替' : '先生に切替'}
            </button>
            
            {renderContent()}

            {isMyPageOpen && (
                <MyPageModal
                    user={currentUser}
                    onClose={() => setIsMyPageOpen(false)}
                    onSave={handleUserUpdate}
                />
            )}
            {isPasswordModalOpen && (
                <PasswordModal
                    onClose={() => setIsPasswordModalOpen(false)}
                    onSubmit={handlePasswordSubmit}
                />
            )}
            <style>{`
                @keyframes bobbing-animation {
                  0% { transform: translateY(0); }
                  50% { transform: translateY(-4px); }
                  100% { transform: translateY(0); }
                }
                .animate-bobbing {
                  animation: bobbing-animation 2.5s ease-in-out infinite;
                }
                @keyframes fade-in-up {
                    0% {
                        opacity: 0;
                        transform: translateY(20px) scale(0.98);
                    }
                    100% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards;
                }
            `}</style>
        </div>
    </div>
  );
}

export default App;