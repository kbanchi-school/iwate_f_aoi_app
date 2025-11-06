import React, { useState } from 'react';
import { User, Avatar, Accessory } from '../types';
import { AVATARS, ACCESSORIES } from '../constants';
import { CoinIcon } from './Icons';
import AvatarDisplay from './AvatarDisplay';

interface ShopScreenProps {
  user: User;
  onPurchase: (itemType: 'avatar' | 'accessory', itemId: string, price: number) => void;
  onBack: () => void;
}

type ShopTab = 'avatars' | 'accessories';

const ShopScreen: React.FC<ShopScreenProps> = ({ user, onPurchase, onBack }) => {
  const [activeTab, setActiveTab] = useState<ShopTab>('avatars');

  const renderItemCard = (item: Avatar | Accessory, type: 'avatar' | 'accessory') => {
    const isOwned = type === 'avatar' 
      ? user.ownedAvatarIds.includes(item.id) 
      : user.ownedAccessoryIds.includes(item.id);
    const canAfford = user.points >= item.price;

    return (
      <div key={item.id} className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-4 flex flex-col items-center justify-between border border-white/50 transform hover:-translate-y-1 transition-all duration-300">
        <div className="h-24 w-24 flex items-center justify-center relative">
          {type === 'avatar' 
            ? <AvatarDisplay avatarId={item.id} accessoryIds={[]} className="w-20 h-20 drop-shadow-md" /> 
            : <div className="w-20 h-20 flex items-center justify-center"><item.icon className="w-16 h-16 drop-shadow-md" /></div>
          }
        </div>
        <p className="text-lg font-bold text-slate-800 mt-2">{item.name}</p>
        <div className="flex items-center text-amber-600 font-semibold my-2">
          <CoinIcon className="w-5 h-5 mr-1 text-yellow-500" />
          <span>{item.price} P</span>
        </div>
        <button
          onClick={() => onPurchase(type, item.id, item.price)}
          disabled={isOwned || !canAfford}
          className="w-full px-4 py-2 font-semibold text-white rounded-lg shadow-md transition-all duration-200 disabled:bg-slate-400 disabled:cursor-not-allowed bg-gradient-to-br from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-slate-400 disabled:to-slate-500"
        >
          {isOwned ? '購入済み' : '購入する'}
        </button>
      </div>
    );
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <header className="text-center mb-6">
        <h2 className="text-5xl font-extrabold text-slate-800 drop-shadow-sm">ショップ</h2>
        <div className="mt-4 inline-flex items-center bg-white/80 backdrop-blur-lg px-6 py-2 rounded-full shadow-md border border-white/50">
          <CoinIcon className="w-8 h-8 text-yellow-500" />
          <span className="text-2xl font-bold text-slate-700 ml-3">{user.points} P</span>
        </div>
      </header>

      <div className="mb-8 flex justify-center bg-white/50 backdrop-blur-sm rounded-xl p-1 shadow-inner">
        <button 
          onClick={() => setActiveTab('avatars')}
          className={`px-6 py-3 text-lg font-semibold transition-all duration-300 rounded-lg w-1/2 ${activeTab === 'avatars' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500'}`}
        >
          アバター
        </button>
        <button 
          onClick={() => setActiveTab('accessories')}
          className={`px-6 py-3 text-lg font-semibold transition-all duration-300 rounded-lg w-1/2 ${activeTab === 'accessories' ? 'bg-white shadow-md text-indigo-600' : 'text-slate-500'}`}
        >
          アクセサリー
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-5">
        {activeTab === 'avatars' && AVATARS.map(avatar => renderItemCard(avatar, 'avatar'))}
        {activeTab === 'accessories' && ACCESSORIES.map(accessory => renderItemCard(accessory, 'accessory'))}
      </div>
    </div>
  );
};

export default ShopScreen;