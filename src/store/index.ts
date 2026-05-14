
import { create } from 'zustand';

// Mock data
const mockCourses = [
  {
    id: '1',
    language: 'en',
    title: '英语入门',
    description: '适合零基础学习者的英语入门课程',
    level: 1,
    duration: 30,
    thumbnailUrl: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400'
  },
  {
    id: '2',
    language: 'en',
    title: '英语进阶',
    description: '提升英语听说读写能力的进阶课程',
    level: 2,
    duration: 45,
    thumbnailUrl: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400'
  },
  {
    id: '3',
    language: 'ja',
    title: '日语入门',
    description: '五十音图和基础日语学习',
    level: 1,
    duration: 35,
    thumbnailUrl: 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400'
  },
  {
    id: '4',
    language: 'ja',
    title: '日语N2备考',
    description: '日语能力考N2级别的备考课程',
    level: 3,
    duration: 60,
    thumbnailUrl: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=400'
  },
  {
    id: '5',
    language: 'ko',
    title: '韩语入门',
    description: '韩语基础发音和常用表达',
    level: 1,
    duration: 30,
    thumbnailUrl: 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400'
  },
  {
    id: '6',
    language: 'ko',
    title: '韩语中级',
    description: '提升韩语会话和写作能力',
    level: 2,
    duration: 50,
    thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400'
  }
];

const mockAchievements = [
  {
    id: '1',
    type: 'streak',
    title: '初学者',
    description: '完成第一天的学习',
    badgeUrl: '🏆',
    earnedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
  },
  {
    id: '2',
    type: 'words',
    title: '词汇达人',
    description: '学习了100个单词',
    badgeUrl: '⭐',
    earnedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
  },
  {
    id: '3',
    type: 'streak',
    title: '坚持一周',
    description: '连续学习7天',
    badgeUrl: '🔥',
    earnedAt: new Date()
  }
];

export const useAppStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  courses: mockCourses,
  progress: {
    todayMinutes: 45,
    completedCourses: 2,
    wordsLearned: 156,
    streakDays: 7
  },
  achievements: mockAchievements,
  currentLanguage: 'en',

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setCourses: (courses) => set({ courses }),
  setProgress: (progress) => set({ progress }),
  setCurrentLanguage: (lang) => set({ currentLanguage: lang }),

  login: (userData) => {
    set({
      user: {
        id: userData.id || '1',
        name: userData.name || userData.username || '学习者',
        email: userData.email,
        avatarUrl: userData.avatarUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200'
      },
      isAuthenticated: true
    });
  },

  register: (email, password, username) => {
    set({
      user: {
        id: '1',
        name: username || email.split('@')[0],
        email,
        avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200'
      },
      isAuthenticated: true
    });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  }
}));
