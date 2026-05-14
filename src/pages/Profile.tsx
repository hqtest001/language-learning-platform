
import React, { useState } from 'react';
import { User, Mail, BookOpen, Trophy, Settings, LogOut } from 'lucide-react';
import { useAppStore } from '../store';

function Profile() {
  const { user, progress, isAuthenticated, logout } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    bio: '热爱语言学习，每天进步一点点！'
  });

  const stats = [
    { icon: BookOpen, value: progress.completedCourses, label: '完成课程', color: 'bg-blue-500' },
    { icon: Trophy, value: progress.wordsLearned, label: '掌握单词', color: 'bg-green-500' },
    { icon: Trophy, value: progress.streakDays, label: '连续天数', color: 'bg-orange-500' }
  ];

  const learningLanguages = [
    { name: '英语', level: '中级', progress: 65, color: 'from-blue-500 to-blue-600' },
    { name: '日语', level: '入门', progress: 30, color: 'from-red-500 to-red-600' },
    { name: '韩语', level: '入门', progress: 15, color: 'from-green-500 to-green-600' }
  ];

  const handleSave = () => {
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-8">
          <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 h-40" />
          
          <div className="px-8 pb-8 -mt-16">
            <div className="flex items-end justify-between mb-6">
              <div className="flex items-end gap-6">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden">
                  <img
                    src={user?.avatarUrl || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200'}
                    alt={user?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pb-2">
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="text-3xl font-bold text-gray-900 border-b-2 border-blue-500 focus:outline-none"
                    />
                  ) : (
                    <h1 className="text-3xl font-bold text-gray-900">{user?.name}</h1>
                  )}
                  {isEditing ? (
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="text-gray-600 mt-1 border-b border-gray-300 focus:border-blue-500 focus:outline-none"
                    />
                  ) : (
                    <p className="text-gray-600 mt-1 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {user?.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex gap-3">
                {isEditing ? (
                  <>
                    <button
                      onClick={handleSave}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      保存
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                    >
                      取消
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
                  >
                    <Settings className="h-4 w-4" />
                    编辑
                  </button>
                )}
              </div>
            </div>

            {isEditing ? (
              <textarea
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="w-full p-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none"
                rows={2}
              />
            ) : (
              <p className="text-gray-700 leading-relaxed">{formData.bio}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
                <div className={`${stat.color} w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <p className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">学习的语言</h2>
          <div className="space-y-6">
            {learningLanguages.map((lang, index) => (
              <div key={index} className="flex items-center gap-6">
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${lang.color} flex items-center justify-center text-2xl font-bold text-white`}>
                  {lang.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{lang.name}</h3>
                    <span className="text-sm text-gray-500">{lang.progress}% · {lang.level}</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${lang.color} transition-all duration-1000`}
                      style={{ width: `${lang.progress}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">设置</h2>
          <div className="space-y-4">
            <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <Settings className="h-6 w-6 text-gray-600" />
                <span className="font-medium text-gray-900">账户设置</span>
              </div>
              <span className="text-gray-400">→</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <BookOpen className="h-6 w-6 text-gray-600" />
                <span className="font-medium text-gray-900">学习偏好</span>
              </div>
              <span className="text-gray-400">→</span>
            </button>
            <button
              onClick={logout}
              className="w-full flex items-center justify-between p-4 rounded-xl hover:bg-red-50 transition-colors text-red-600"
            >
              <div className="flex items-center gap-4">
                <LogOut className="h-6 w-6" />
                <span className="font-medium">退出登录</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
