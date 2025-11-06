import React, { useState, useCallback, useEffect } from 'react';
import { View, User, QuizGroup } from './types';
import { MOCK_USERS, INITIAL_QUIZ_GROUPS } from './constants';
import HomeScreen from './components/HomeScreen';
import QuizScreen from './components/QuizScreen';
import ShopScreen from './components/ShopScreen';
import RankingScreen from './components/RankingScreen';
import CreateQuizScreen from './components/CreateQuizScreen';
import MyPageModal from './components/MyPageModal';
import AuthScreen from './components/AuthScreen';
import ConfirmModal from './components/ConfirmModal';
import { BackIcon, LogoutIcon, SwitchUserIcon } from './components/Icons';

function App() {
  const [view, setView] = useState<View>('home');
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [quizGroups, setQuizGroups] = useState<QuizGroup[]>(INITIAL_QUIZ_GROUPS);
  const [isMyPageOpen, setIsMyPageOpen] = useState(false);
  const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] = useState(false);
  const [isPresentationMode, setIsPresentationMode] = useState(false);

  useEffect(() => {
    // Initialize users from localStorage or mock data
    const storedUsers = localStorage.getItem('quiz-app-users');
    if (storedUsers) {
      setAllUsers(JSON.parse(storedUsers));
    } else {
      setAllUsers(MOCK_USERS);
      localStorage.setItem('quiz-app-users', JSON.stringify(MOCK_USERS));
    }
  }, []);
  
  useEffect(() => {
    // Check for logged in user session
    const loggedInUserId = localStorage.getItem('quiz-app-currentUser');
    if (loggedInUserId && allUsers.length > 0) {
      const user = allUsers.find(u => u.id === loggedInUserId);
      setCurrentUser(user || null);
    }
  }, [allUsers]);

  const handleUserUpdate = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    const updatedUsers = allUsers.map(u => u.id === updatedUser.id ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem('quiz-app-users', JSON.stringify(updatedUsers));
  };
  
  const handleLogin = (email: string, password: string) => {
    const user = allUsers.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('quiz-app-currentUser', user.id);
    } else {
      alert('メールアドレスまたはパスワードが違います。');
    }
  };

  const handlePresentationLogin = (userToLogin: User) => {
    const userFromState = allUsers.find(u => u.id === userToLogin.id);
    if (userFromState) {
        setCurrentUser(userFromState);
    } else {
        // Fallback if user somehow not in state, though it shouldn't happen
        setCurrentUser(userToLogin);
    }
  };

  const handleSwitchUser = () => {
      setCurrentUser(null);
  };

  const handleRegister = (email: string, password: string, nickname: string) => {
    if (allUsers.some(u => u.email === email)) {
      alert('このメールアドレスは既に使用されています。');
      return;
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      password,
      nickname,
      avatarId: 'avatar1',
      accessoryIds: [],
      points: 0,
      correctAnswers: 0,
      isTeacher: false, // Default to student
      ownedAvatarIds: ['avatar1', 'avatar4'],
      ownedAccessoryIds: [],
      className: '未設定',
    };
    const updatedUsers = [...allUsers, newUser];
    setAllUsers(updatedUsers);
    localStorage.setItem('quiz-app-users', JSON.stringify(updatedUsers));
    setCurrentUser(newUser);
    localStorage.setItem('quiz-app-currentUser', newUser.id);
  };

  const handleLogoutConfirm = () => {
    setCurrentUser(null);
    localStorage.removeItem('quiz-app-currentUser');
    setView('home');
    setIsLogoutConfirmOpen(false);
  };

  const handleQuizComplete = useCallback((newPoints: number, correctCount: number) => {
    if (!currentUser) return;
    const updatedUser = {
      ...currentUser,
      points: currentUser.points + newPoints,
      correctAnswers: currentUser.correctAnswers + correctCount,
    };
    handleUserUpdate(updatedUser);
  }, [currentUser]);
  
  const handlePurchase = useCallback((itemType: 'avatar' | 'accessory', itemId: string, price: number) => {
    if (!currentUser) return;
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

  const renderContent = () => {
    if (!currentUser) {
      return (
        <AuthScreen 
            onLogin={handleLogin} 
            onRegister={handleRegister} 
            isPresentationMode={isPresentationMode}
            setIsPresentationMode={setIsPresentationMode}
            onPresentationLogin={handlePresentationLogin}
            allUsers={allUsers}
        />
      );
    }

    switch (view) {
      case 'quiz':
        return <QuizScreen quizGroups={quizGroups} user={currentUser} users={allUsers} onQuizComplete={handleQuizComplete} onBack={() => setView('home')} />;
      case 'shop':
        return <ShopScreen user={currentUser} onPurchase={handlePurchase} onBack={() => setView('home')} />;
      case 'ranking':
        return <RankingScreen currentUser={currentUser} users={allUsers} onBack={() => setView('home')} />;
      case 'createQuiz':
        return <CreateQuizScreen onSaveGroup={handleSaveQuizGroup} onBack={() => setView('home')} currentUser={currentUser} />;
      case 'home':
      default:
        return <HomeScreen user={currentUser} setView={setView} onMyPageOpen={() => setIsMyPageOpen(true)} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-indigo-50 to-purple-100 font-sans text-slate-800">
        <div className="relative container mx-auto flex flex-col items-center justify-center min-h-screen py-6 px-4">
            {currentUser && view !== 'home' && (
                <button 
                  onClick={() => setView('home')}
                  className="absolute top-5 left-5 p-3 bg-white/60 backdrop-blur-sm rounded-full shadow-md hover:bg-white/80 transition-all z-10"
                >
                    <BackIcon className="w-6 h-6 text-slate-700" />
                </button>
            )}
            {currentUser && (
              isPresentationMode 
              ? (
                  <button onClick={handleSwitchUser} title="ユーザー切り替え" className="absolute top-5 right-5 p-3 bg-white/60 backdrop-blur-sm rounded-full shadow-md hover:bg-white/80 transition-all z-10">
                      <SwitchUserIcon className="w-6 h-6 text-slate-700" />
                  </button>
              )
              : (
                  <button onClick={() => setIsLogoutConfirmOpen(true)} title="ログアウト" className="absolute top-5 right-5 p-3 bg-white/60 backdrop-blur-sm rounded-full shadow-md hover:bg-white/80 transition-all z-10">
                      <LogoutIcon className="w-6 h-6 text-slate-700" />
                  </button>
              )
            )}
            
            {renderContent()}

            {isMyPageOpen && currentUser && (
                <MyPageModal
                    user={currentUser}
                    onClose={() => setIsMyPageOpen(false)}
                    onSave={handleUserUpdate}
                />
            )}

            {isLogoutConfirmOpen && (
              <ConfirmModal
                message="本当にログアウトしますか？"
                confirmText="ログアウト"
                cancelText="キャンセル"
                onConfirm={handleLogoutConfirm}
                onClose={() => setIsLogoutConfirmOpen(false)}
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