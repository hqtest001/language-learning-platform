
import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Headphones, MessageCircle, Brain, ArrowRight, Clock, Award, Zap } from 'lucide-react';
import { useAppStore } from '../store';

function Home() {
  const { courses, progress, isAuthenticated } = useAppStore();

  const featuredCourses = courses.slice(0, 3);

  const learningModules = [
    {
      id: 'vocabulary',
      title: '单词记忆',
      description: '通过闪卡和科学的记忆曲线高效学习单词',
      icon: Brain,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'grammar',
      title: '语法练习',
      description: '互动式语法练习，即时反馈和详细解析',
      icon: BookOpen,
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'speaking',
      title: '口语跟读',
      description: 'AI 发音评分，实时纠正你的发音',
      icon: MessageCircle,
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'listening',
      title: '听力训练',
      description: '多样化的听力材料，提升理解能力',
      icon: Headphones,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50">
      <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-orange-500 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              开启你的语言学习之旅
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              沉浸式学习体验，掌握英语、日语、韩语等主流语言
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/courses"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                浏览课程
              </Link>
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="px-8 py-4 bg-orange-500 text-white rounded-lg font-semibold text-lg hover:bg-orange-600 transition-colors shadow-lg border-2 border-white"
                >
                  免费注册
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {isAuthenticated && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">你的学习概览</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{progress.todayMinutes}</p>
              <p className="text-gray-600">今日学习（分钟）</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-green-100 p-3 rounded-lg">
                  <Award className="h-6 w-6 text-green-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{progress.completedCourses}</p>
              <p className="text-gray-600">完成课程</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-orange-100 p-3 rounded-lg">
                  <Brain className="h-6 w-6 text-orange-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{progress.wordsLearned}</p>
              <p className="text-gray-600">单词掌握</p>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center mb-4">
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Zap className="h-6 w-6 text-purple-600" />
                </div>
              </div>
              <p className="text-3xl font-bold text-gray-900">{progress.streakDays}</p>
              <p className="text-gray-600">连续学习天数</p>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">互动学习模块</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningModules.map((module) => {
            const Icon = module.icon;
            return (
              <Link
                key={module.id}
                to={`/learn/${module.id}`}
                className="group"
              >
                <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2">
                  <div className={`bg-gradient-to-br ${module.color} w-16 h-16 rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{module.title}</h3>
                  <p className="text-gray-600">{module.description}</p>
                  <div className="mt-4 flex items-center text-blue-600 font-medium group-hover:text-blue-700">
                    开始学习 <ArrowRight className="h-4 w-4 ml-2" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">精选课程</h2>
          <Link
            to="/courses"
            className="text-blue-600 font-medium hover:text-blue-700 flex items-center"
          >
            查看全部 <ArrowRight className="h-4 w-4 ml-1" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={course.thumbnailUrl}
                alt={course.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    course.language === 'en' ? 'bg-blue-100 text-blue-800' :
                    course.language === 'ja' ? 'bg-red-100 text-red-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {course.language === 'en' ? '英语' : course.language === 'ja' ? '日语' : '韩语'}
                  </span>
                  <span className="ml-2 px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    Level {course.level}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-4">{course.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">{course.duration} 分钟</span>
                  <Link
                    to={`/courses`}
                    className="text-blue-600 font-medium hover:text-blue-700"
                  >
                    查看详情 →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
