import React, { useState } from 'react';
import { User } from '../types';
import { AVATARS, ACCESSORIES } from '../constants';
import AvatarDisplay from './AvatarDisplay';

interface MyPageModalProps {
  user: User;
  onClose: () => void;
  onSave: (updatedUser: User) => void;
}

const MyPageModal: React.FC<MyPageModalProps> = ({ user, onClose, onSave }) => {
  const [nickname, setNickname] = useState(user.nickname);
  const [selectedAvatarId, setSelectedAvatarId] = useState(user.avatarId);
  const [selectedAccessoryIds, setSelectedAccessoryIds] = useState(user.accessoryIds);

  const handleSave = () => {
    onSave({
      ...user,
      nickname,
      avatarId: selectedAvatarId,
      accessoryIds: selectedAccessoryIds,
    });
    onClose();
  };
  
  const toggleAccessory = (id: string) => {
    setSelectedAccessoryIds(prev =>
      prev.includes(id) ? prev.filter(accId => accId !== id) : [...prev, id]
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
      <div className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl w-full max-w-md p-6 animate-fade-in-up flex flex-col border border-white/50">
        <h2 className="text-3xl font-bold text-center mb-6 text-slate-800">マイページ</h2>
        
        <div className="overflow-y-auto max-h-[60vh] -mr-3 pr-3">
            <div className="mb-4">
              <label htmlFor="nickname" className="block text-md font-semibold text-slate-700 mb-2">ニックネーム</label>
              <input
                id="nickname"
                type="text"
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300/80 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white/80"
              />
            </div>
            
            <div className="mb-4">
              <label className="block text-md font-semibold text-slate-700 mb-2">学級</label>
              <p className="w-full px-4 py-2 bg-slate-200/70 text-slate-700 rounded-lg shadow-inner text-base">
                  {user.className || '未設定'}
              </p>
            </div>
            
            <div className="mb-4">
              <p className="block text-md font-semibold text-slate-700 mb-2">アバター</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {AVATARS.filter(a => user.ownedAvatarIds.includes(a.id)).map(avatar => (
                  <button 
                    key={avatar.id} 
                    onClick={() => setSelectedAvatarId(avatar.id)}
                    className={`p-2 rounded-xl border-2 transition-all duration-200 ${selectedAvatarId === avatar.id ? 'border-indigo-500 bg-indigo-100/80 ring-2 ring-indigo-300' : 'border-transparent hover:bg-slate-100/80'}`}
                  >
                    <AvatarDisplay avatarId={avatar.id} accessoryIds={[]} className="w-full aspect-square" />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="block text-md font-semibold text-slate-700 mb-2">アクセサリー</p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-4">
                {ACCESSORIES.filter(a => user.ownedAccessoryIds.includes(a.id)).map(accessory => (
                  <button 
                    key={accessory.id} 
                    onClick={() => toggleAccessory(accessory.id)}
                    className={`p-2 rounded-xl border-2 transition-all duration-200 ${selectedAccessoryIds.includes(accessory.id) ? 'border-indigo-500 bg-indigo-100/80 ring-2 ring-indigo-300' : 'border-transparent hover:bg-slate-100/80'}`}
                  >
                    <div className="w-full aspect-square flex items-center justify-center relative bg-slate-100/80 rounded-lg">
                       <accessory.icon className="w-12 h-12 sm:w-14 sm:h-14" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
        </div>
        
        <div className="flex justify-end space-x-3 mt-auto pt-4">
          <button onClick={onClose} className="px-5 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition-all duration-200">キャンセル</button>
          <button onClick={handleSave} className="px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg">保存する</button>
        </div>
      </div>
    </div>
  );
};

export default MyPageModal;