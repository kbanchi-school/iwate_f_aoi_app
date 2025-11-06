import React from 'react';

export type View = 'home' | 'quiz' | 'shop' | 'ranking' | 'createQuiz';

export interface Avatar {
  id: string;
  name: string;
  icon: React.FC<{ className?: string }>;
  price: number;
}

export interface Accessory {
  id: string;
  name: string;
  icon: React.FC<{ className?: string }>;
  price: number;
}

export interface User {
  id: string;
  email: string;
  password: string;
  nickname: string;
  avatarId: string;
  accessoryIds: string[];
  points: number;
  correctAnswers: number;
  isTeacher: boolean;
  ownedAvatarIds: string[];
  ownedAccessoryIds: string[];
  className?: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  points: number;
}

export interface QuizGroup {
  id: string;
  title: string;
  questions: Question[];
  creatorId?: string;
}

export interface RankingEntry {
  rank: number;
  user: User;
  score: number;
}