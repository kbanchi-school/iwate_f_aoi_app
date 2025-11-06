import React from 'react';

export const UserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

export const QuestionIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const RankingIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

export const ShopIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
    </svg>
);

export const PlusCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const BackIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
    </svg>
);

export const CoinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v.093c-1.72.23-3.14 1.76-3.14 3.657 0 1.898 1.42 3.427 3.14 3.657v1.843a.75.75 0 001.5 0v-1.843c1.72-.23 3.14-1.76 3.14-3.657 0-1.898-1.42-3.427-3.14-3.657V6z" clipRule="evenodd" />
    </svg>
);

export const TrophyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M17.663 3.118c.225.015.45.032.673.05C19.876 3.298 21 4.604 21 6.109v2.666c0 1.506-1.124 2.812-2.664 2.942a8.903 8.903 0 01-1.163 2.206c-1.562 1.562-3.633 2.343-5.702 2.343s-4.14-1.07-5.702-2.343A8.903 8.903 0 014.5 11.717C2.96 11.587 1.838 10.28 1.838 8.775V6.109c0-1.506 1.124-2.812 2.664-2.942.224-.018.448-.035.673-.05A9.01 9.01 0 0112 2.25c1.807 0 3.518.528 4.986.991l.677-.846a.75.75 0 011.23.822l-.83 1.038zm-3.064 4.542a.75.75 0 01.636 1.288A7.401 7.401 0 0012 10.5a7.401 7.401 0 00-3.235-1.552.75.75 0 11.636-1.288 8.901 8.901 0 015.203 0zM15 19.5a3 3 0 11-6 0 3 3 0 016 0z" clipRule="evenodd" />
    </svg>
);

export const LogoutIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

export const SwitchUserIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
  </svg>
);

// Avatars
export const RabbitIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#FFF0F5" stroke="#E6A4B4" strokeWidth="4">
            <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" />
            <path d="M35 32 C 35 12, 25 5, 25 5 C 20 15, 20 32, 20 32" />
            <path d="M65 32 C 65 12, 75 5, 75 5 C 80 15, 80 32, 80 32" />
        </g>
        <g fill="#F38BA0" stroke="none">
            <circle cx="38" cy="52" r="6" />
            <circle cx="62" cy="52" r="6" />
        </g>
        <path d="M50 62 C 52 68, 48 68, 50 62" stroke="#F38BA0" strokeWidth="3" fill="none" />
    </svg>
);
export const PandaIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="white" stroke="#4C4F69" strokeWidth="4">
            <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" />
        </g>
        <g fill="#4C4F69" stroke="none">
            <circle cx="28" cy="30" r="15" />
            <circle cx="72" cy="30" r="15" />
            <ellipse cx="38" cy="55" rx="10" ry="12" />
            <ellipse cx="62" cy="55" rx="10" ry="12" />
            <path d="M50 65 C 48 72, 52 72, 50 65" />
        </g>
         <g fill="white" stroke="none">
            <circle cx="37" cy="54" r="3" />
            <circle cx="63" cy="54" r="3" />
        </g>
    </svg>
);
export const SmileyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" fill="#F9E2AF" stroke="#DDAA33" strokeWidth="4"/>
        <g fill="#4C4F69">
            <circle cx="35" cy="48" r="6" />
            <circle cx="65" cy="48" r="6" />
        </g>
        <path d="M35 65 C 45 75, 55 75, 65 65" stroke="#4C4F69" strokeWidth="5" fill="none"/>
    </svg>
);
export const CatIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#FCE9CF" stroke="#E5C1A3" strokeWidth="4">
            <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" />
            <path d="M15 35 L 30 15 L 40 25" />
            <path d="M85 35 L 70 15 L 60 25" />
        </g>
        <g fill="#4C4F69" stroke="none">
            <circle cx="38" cy="52" r="6" />
            <circle cx="62" cy="52" r="6" />
        </g>
        <path d="M45 65 C 50 70, 55 65, 50 65" stroke="#E5C1A3" strokeWidth="3" fill="none" />
        <path d="M50 65 L 50 70" stroke="#E5C1A3" strokeWidth="3" />
    </svg>
);
export const DogIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#D2B48C" stroke="#8B4513" strokeWidth="4">
            <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" />
            <path d="M20 50 C 20 20, 35 15, 35 35 L 35 60 Z" />
            <path d="M80 50 C 80 20, 65 15, 65 35 L 65 60 Z" />
        </g>
        <g fill="#4C4F69" stroke="none">
            <circle cx="38" cy="52" r="6" />
            <circle cx="62" cy="52" r="6" />
            <path d="M50 65 C 45 75, 55 75, 50 65" />
        </g>
    </svg>
);
export const SnakeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 85 C 70 85, 80 65, 60 60 S 20 50, 40 45 S 80 35, 60 30 S 30 25, 50 20" fill="none" stroke="#A6E3A1" strokeWidth="12" />
        <circle cx="53" cy="20" r="3" fill="#4C4F69" />
        <circle cx="47" cy="20" r="3" fill="#4C4F69" />
    </svg>
);
export const ChameleonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M30 70 C 10 70, 15 40, 40 40 C 70 40, 80 60, 70 70 C 90 70, 95 80, 75 85 C 50 95, 40 80, 30 70 Z" fill="#81C784" stroke="#4C4F69" strokeWidth="4"/>
        <path d="M75 85 C 85 95, 70 100, 65 90 S 70 80, 75 85" fill="none" stroke="#4C4F69" strokeWidth="4"/>
        <circle cx="50" cy="50" r="10" fill="white" stroke="#4C4F69" strokeWidth="3" />
        <circle cx="52" cy="52" r="5" fill="#4C4F69" />
    </svg>
);
export const ChickIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" fill="#FDD835" stroke="#FBC02D" strokeWidth="4"/>
        <path d="M50 40 L 55 35 L 50 30" fill="#FBC02D"/>
        <g fill="#4C4F69">
            <circle cx="38" cy="52" r="6" />
            <circle cx="62" cy="52" r="6" />
        </g>
        <path d="M50 65 L 55 70 L 45 70 Z" fill="#FFA726"/>
    </svg>
);
export const ChickenIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" fill="#E0E0E0" stroke="#9E9E9E" strokeWidth="4"/>
        <path d="M50 20 C 40 10, 60 10, 50 20 C 45 15, 55 15, 50 20" fill="#F44336" stroke="#C62828" strokeWidth="3"/>
        <g fill="#4C4F69">
            <circle cx="42" cy="50" r="5" />
            <circle cx="58" cy="50" r="5" />
        </g>
        <path d="M50 65 L 55 70 L 45 70 Z" fill="#FFA726"/>
    </svg>
);
export const HorseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#A1887F" stroke="#5D4037" strokeWidth="4">
            <path d="M50 90 C 30 90, 20 70, 20 50 C 20 20, 40 10, 50 10 C 60 10, 80 20, 80 50 C 80 70, 70 90, 50 90 Z" />
            <path d="M40 15 C 30 5, 70 5, 60 15" fill="#5D4037" />
        </g>
        <g fill="white" stroke="#4C4F69" strokeWidth="2">
            <ellipse cx="38" cy="48" rx="8" ry="10" />
            <ellipse cx="62" cy="48" rx="8" ry="10" />
        </g>
        <g fill="#4C4F69">
            <circle cx="38" cy="48" r="4" />
            <circle cx="62" cy="48" r="4" />
        </g>
        <circle cx="35" cy="70" r="3" fill="#5D4037" />
        <circle cx="65" cy="70" r="3" fill="#5D4037" />
    </svg>
);
export const SkeletonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 85 C 25 85, 15 65, 15 45 C 15 25, 30 10, 50 10 C 70 10, 85 25, 85 45 C 85 65, 75 85, 50 85 Z" fill="white" stroke="#4C4F69" strokeWidth="4" />
        <g fill="#4C4F69">
            <circle cx="35" cy="45" r="10" />
            <circle cx="65" cy="45" r="10" />
            <path d="M50 60 L 55 70 L 45 70 Z" />
        </g>
        <path d="M42 78 L 42 85 M 50 78 L 50 85 M 58 78 L 58 85" stroke="#4C4F69" strokeWidth="3" />
    </svg>
);
export const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 30 C 30 10, 10 30, 10 50 C 10 70, 50 90, 50 90 C 50 90, 90 70, 90 50 C 90 30, 70 10, 50 30 Z" fill="#F06292" stroke="#C2185B" strokeWidth="4" />
    </svg>
);
export const MochiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 80 C 20 80, 10 70, 10 60 C 10 50, 20 40, 50 40 C 80 40, 90 50, 90 60 C 90 70, 80 80, 50 80 Z" fill="#F5F5F5" stroke="#BDBDBD" strokeWidth="4" />
        <g fill="#4C4F69" stroke="none">
            <circle cx="38" cy="60" r="5" />
            <circle cx="62" cy="60" r="5" />
        </g>
    </svg>
);
export const SenbeiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="50" r="40" fill="#FBC02D" stroke="#8D6E63" strokeWidth="4"/>
        <g fill="#8D6E63">
             <circle cx="35" cy="48" r="5" />
            <circle cx="65" cy="48" r="5" />
        </g>
        <path d="M35 65 C 45 75, 55 75, 65 65" stroke="#8D6E63" strokeWidth="4" fill="none"/>
    </svg>
);
export const FriedEggIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 50 C 20 50, 10 80, 40 90 C 70 100, 90 80, 90 60 C 90 40, 70 20, 50 20 C 30 20, 20 30, 50 50 Z" fill="white" stroke="#E0E0E0" strokeWidth="4" />
        <circle cx="55" cy="55" r="20" fill="#FFC107" stroke="#FFA000" strokeWidth="4"/>
    </svg>
);
export const SheepIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#F5F5F5" stroke="#BDBDBD" strokeWidth="4">
            <circle cx="50" cy="50" r="25" />
            <circle cx="30" cy="40" r="15" />
            <circle cx="70" cy="40" r="15" />
            <circle cx="35" cy="65" r="15" />
            <circle cx="65" cy="65" r="15" />
        </g>
        <g fill="#FFE0B2" stroke="#FB8C00" strokeWidth="3">
            <path d="M50 70 C 45 70, 40 60, 50 50 C 60 60, 55 70, 50 70 Z" />
        </g>
        <g fill="#4C4F69">
            <circle cx="45" cy="58" r="4" />
            <circle cx="55" cy="58" r="4" />
        </g>
    </svg>
);
export const MonkeyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#A1887F" stroke="#5D4037" strokeWidth="4">
            <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" />
        </g>
        <path d="M50 60 C 25 60, 20 40, 50 35 C 80 40, 75 60, 50 60 Z" fill="#FFE0B2" />
        <g fill="#4C4F69" stroke="none">
            <circle cx="38" cy="52" r="6" />
            <circle cx="62" cy="52" r="6" />
        </g>
        <path d="M35 70 C 45 80, 55 80, 65 70" stroke="#4C4F69" strokeWidth="4" fill="none"/>
    </svg>
);
export const DragonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#81C784" stroke="#388E3C" strokeWidth="4">
            <path d="M50 90 C 25 90, 10 70, 10 50 C 10 30, 25 10, 50 10 C 75 10, 90 30, 90 50 C 90 70, 75 90, 50 90 Z" />
            <path d="M30 20 L 50 5 L 70 20" />
            <path d="M20 50 L 5 50 M 80 50 L 95 50" />
        </g>
        <g fill="#4C4F69" stroke="none">
            <circle cx="38" cy="52" r="6" />
            <circle cx="62" cy="52" r="6" />
        </g>
    </svg>
);
export const SlimeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 80 C 20 50, 30 40, 50 40 C 70 40, 80 50, 80 80 Z" fill="#4FC3F7" stroke="#039BE5" strokeWidth="4" />
        <g fill="white" stroke="#4C4F69" strokeWidth="2">
            <circle cx="40" cy="65" r="8" />
            <circle cx="60" cy="65" r="8" />
        </g>
         <g fill="#4C4F69" stroke="none">
            <circle cx="42" cy="65" r="4" />
            <circle cx="62" cy="65" r="4" />
        </g>
    </svg>
);
export const GhostIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 90 L 20 50 C 20 20, 80 20, 80 50 L 80 90 L 70 80 L 60 90 L 50 80 L 40 90 L 30 80 Z" fill="white" stroke="#9E9E9E" strokeWidth="4" />
        <g fill="#4C4F69" stroke="none">
            <circle cx="40" cy="55" r="8" />
            <circle cx="60" cy="55" r="8" />
        </g>
    </svg>
);



// Accessories
export const HatIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#A6E3A1" stroke="#4C4F69" strokeWidth="4">
            <rect x="10" y="35" width="80" height="15" rx="5" />
            <path d="M25 35 C 25 15, 75 15, 75 35 Z" />
        </g>
    </svg>
);
export const SunglassesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#4C4F69" stroke="#1E1E2E" strokeWidth="4">
            <path d="M10 40 L 40 40 L 45 55 L 5 55 Z" />
            <path d="M90 40 L 60 40 L 55 55 L 95 55 Z" />
            <path d="M40 40 L 60 40" strokeWidth="5"/>
        </g>
    </svg>
);
export const GlassesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#838BAA" strokeWidth="5" fill="none">
            <circle cx="30" cy="50" r="18" />
            <circle cx="70" cy="50" r="18" />
            <path d="M48 50 L 52 50" />
        </g>
    </svg>
);
export const RibbonIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#F38BA0" stroke="#D9667E" strokeWidth="4">
            <circle cx="50" cy="50" r="10"/>
            <path d="M50 50 L 20 20 L 30 50 L 20 80 Z" />
            <path d="M50 50 L 80 20 L 70 50 L 80 80 Z" />
        </g>
    </svg>
);
export const CrownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#F9E2AF" stroke="#DDAA33" strokeWidth="4">
            <path d="M15 80 L 85 80 L 80 40 L 65 55 L 50 30 L 35 55 L 20 40 Z" />
            <circle cx="20" cy="40" r="5" />
            <circle cx="50" cy="30" r="5" />
            <circle cx="80" cy="40" r="5" />
        </g>
    </svg>
);
export const PropellerBeanieIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g>
            <path d="M25 50 C 25 30, 75 30, 75 50 Z" fill="#4FC3F7" stroke="#039BE5" strokeWidth="4"/>
            <path d="M50 30 L 50 20" stroke="#4C4F69" strokeWidth="3" />
            <path d="M30 20 L 70 20" stroke="#FDD835" strokeWidth="5" />
        </g>
    </svg>
);
export const MustacheIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 60 C 30 50, 40 50, 50 60 C 60 50, 70 50, 80 60" fill="none" stroke="#4C4F69" strokeWidth="6"/>
    </svg>
);
export const HeadphonesIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g>
            <path d="M20 50 C 20 20, 80 20, 80 50" fill="none" stroke="#4C4F69" strokeWidth="6"/>
            <rect x="10" y="50" width="20" height="30" rx="5" fill="#F44336" stroke="#C62828" strokeWidth="4" />
            <rect x="70" y="50" width="20" height="30" rx="5" fill="#F44336" stroke="#C62828" strokeWidth="4" />
        </g>
    </svg>
);
export const ScarfIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
        <g fill="#80CBC4" stroke="#00796B" strokeWidth="4">
            <path d="M25 80 C 20 70, 80 70, 75 80 C 70 90, 30 90, 25 80 Z" />
            <path d="M70 80 L 80 95 L 75 95 L 65 80" />
        </g>
    </svg>
);