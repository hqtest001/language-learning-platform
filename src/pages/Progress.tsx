
import React from 'react';
import { Trophy, BookOpen, Clock, TrendingUp, Calendar, BarChart3 } from 'lucide-react';
import { useAppStore } from '../store';

function Progress() {
  const { progress, achievements } = useAppStore();

  const weeklyData = [
    { day: '周一', minutes: 45 },
    { day: '周二', minutes: 60 },
    { day: '周三', minutes: 30 },
    { day: '周四', minutes: 90 },
    { day: '周五', minutes: 45 },
    { day: '周六', minutes: 120 },
    { day: '周日', minutes: 60 }
  ];

  const maxMinutes = Math.max(...weeklyData.map(d => d.minutes));

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">学习进度</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-100 p-3 rounded-xl">
                <Clock className="h-8 w-8 text-blue-600" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{progress.todayMinutes}</p>
            <p className="text-gray-600">今日学习（分钟）</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-100 p-3 rounded-xl">
                <BookOpen className="h-8 w-8 text-green-600" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{progress.completedCourses}</p>
            <p className="text-gray-600">完成课程</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-orange-100 p-3 rounded-xl">
                <Trophy className="h-8 w-8 text-orange-600" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{progress.wordsLearned}</p>
            <p className="text-gray-600">掌握单词</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6 hover:shadow-2xl transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-100 p-3 rounded-xl">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
            </div>
            <p className="text-4xl font-bold text-gray-900 mb-2">{progress.streakDays}</p>
            <p className="text-gray-600">连续学习天数</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <BarChart3 className="h-6 w-6 mr-3 text-blue-600" />
              本周学习时间
            </h2>
            <div className="h-64 flex items-end justify-around gap-2">
              {weeklyData.map((data, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="w-12 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500 hover:from-blue-600 hover:to-blue-500"
                    style={{ height: `${(data.minutes / maxMinutes) * 180}px` }}
                  />
                  <p className="text-sm text-gray-600 mt-3">{data.day}</p>
                  <p className="text-xs text-gray-500">{data.minutes}m</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Trophy className="h-6 w-6 mr-3 text-orange-600" />
              获得的成就
            </h2>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="flex items-center gap-4 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                  <div className="text-4xl">{achievement.badgeUrl}</div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">{achievement.title}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </div>
                  <div className="text-xs text-gray-500">
                    {achievement.earnedAt.toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Calendar className="h-6 w-6 mr-3 text-green-600" />
            学习日历
          </h2>
          <div className="grid grid-cols-7 gap-2">
            {['日', '一', '二', '三', '四', '五', '六'].map((day, index) => (
              <div key={index} className="text-center text-sm font-semibold text-gray-500 pb-2">
                {day}
              </div>
            ))}
            {Array.from({ length: 30 }).map((_, index) => {
              const hasStudied = Math.random() > 0.3;
              const intensity = Math.random();
              return (
                <div
                  key={index}
                  className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-all ${
                    hasStudied
                      ? intensity > 0.7
                        ? 'bg-green-500 text-white hover:bg-green-600'
                        : intensity > 0.4
                        ? 'bg-green-400 text-white hover:bg-green-500'
                        : 'bg-green-300 text-white hover:bg-green-400'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {index + 1}
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-gray-100 rounded" />
              <span className="text-sm text-gray-600">未学习</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-300 rounded" />
              <span className="text-sm text-gray-600">少量学习</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-400 rounded" />
              <span className="text-sm text-gray-600">中等学习</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded" />
              <span className="text-sm text-gray-600">大量学习</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Progress;
