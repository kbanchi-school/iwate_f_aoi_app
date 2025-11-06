import React from 'react';
import { AVATARS, ACCESSORIES } from '../constants';

interface AvatarDisplayProps {
  avatarId: string;
  accessoryIds: string[];
  className?: string;
}

const AvatarDisplay: React.FC<AvatarDisplayProps> = ({ avatarId, accessoryIds, className }) => {
  const AvatarIcon = AVATARS.find(a => a.id === avatarId)?.icon;

  if (!AvatarIcon) {
    return null; // or a default avatar
  }
  
  const getAccessoryClassName = (accessoryId: string) => {
    switch(accessoryId) {
      case 'accessory1': // ぼうし
        return 'absolute w-[70%] top-[-25%] left-1/2 -translate-x-1/2';
      case 'accessory2': // サングラス
        return 'absolute w-[70%] top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2';
      case 'accessory3': // メガネ
        return 'absolute w-[75%] top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2';
      case 'accessory4': // リボン
        return 'absolute w-[35%] top-[10%] left-[18%] -rotate-12';
      case 'accessory5': // 王冠
        return 'absolute w-[60%] top-[-5%] left-1/2 -translate-x-1/2';
      case 'accessory6': // プロペラ帽
        return 'absolute w-[60%] top-[-15%] left-1/2 -translate-x-1/2';
      case 'accessory7': // ヒゲ
        return 'absolute w-[50%] top-[62%] left-1/2 -translate-x-1/2';
      case 'accessory8': // ヘッドホン
        return 'absolute w-[100%] top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2';
       case 'accessory9': // スカーフ
        return 'absolute w-[70%] top-[70%] left-1/2 -translate-x-1/2';
      default:
        return 'absolute';
    }
  };

  return (
    <div className={`relative flex items-center justify-center animate-bobbing ${className}`}>
      <AvatarIcon className="w-full h-full" />
      {accessoryIds.map(accId => {
        const AccessoryIcon = ACCESSORIES.find(a => a.id === accId)?.icon;
        return AccessoryIcon ? <AccessoryIcon key={accId} className={getAccessoryClassName(accId)} /> : null;
      })}
    </div>
  );
};

export default AvatarDisplay;