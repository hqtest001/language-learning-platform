
import React, { useState } from 'react';
import { Trophy, MessageSquare, Heart, Share2, User, TrendingUp } from 'lucide-react';
import { useAppStore } from '../store';

function Community() {
  const { achievements, isAuthenticated } = useAppStore();
  const [posts, setPosts] = useState([
    {
      id: '1',
      user: {
        name: '小明',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'
      },
      content: '今天终于完成了日语N5的全部课程！坚持了3个月，感觉非常有成就感！加油！',
      language: '日语',
      likes: 128,
      comments: 24,
      timeAgo: '2小时前',
      isLiked: false
    },
    {
      id: '2',
      user: {
        name: 'Lisa',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
      },
      content: '分享一个很棒的学习方法：每天早上起床后花30分钟听英语新闻，然后跟读模仿发音。坚持了一个月，口语进步很大！',
      language: '英语',
      likes: 256,
      comments: 42,
      timeAgo: '5小时前',
      isLiked: true
    },
    {
      id: '3',
      user: {
        name: '阿杰',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
      },
      content: '有一起学习韩语的小伙伴吗？可以建个群互相打卡，互相鼓励！',
      language: '韩语',
      likes: 67,
      comments: 38,
      timeAgo: '1天前',
      isLiked: false
    }
  ]);

  const leaderboard = [
    { rank: 1, name: '学霸王', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80', days: 365, words: 5000 },
    { rank: 2, name: '语言学霸', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80', days: 298, words: 4200 },
    { rank: 3, name: '坚持达人', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80', days: 256, words: 3800 },
    { rank: 4, name: '勤奋学习者', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80', days: 198, words: 2900 },
    { rank: 5, name: '语言爱好者', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80', days: 156, words: 2200 }
  ];

  const toggleLike = (postId) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-12 text-center">学习社区</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <MessageSquare className="h-6 w-6 mr-3 text-blue-600" />
              社区动态
            </h2>

            {posts.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl shadow-xl p-6 mb-6 hover:shadow-2xl transition-shadow">
                <div className="flex items-center gap-4 mb-4">
                  <img src={post.user.avatar} alt={post.user.name} className="w-12 h-12 rounded-full object-cover" />
                  <div className="flex-1">
                    <p className="font-bold text-gray-900">{post.user.name}</p>
                    <p className="text-sm text-gray-500">{post.timeAgo}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.language === '英语' ? 'bg-blue-100 text-blue-800' :
                    post.language === '日语' ? 'bg-red-100 text-red-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {post.language}
                  </span>
                </div>
                <p className="text-gray-700 mb-4 leading-relaxed">{post.content}</p>
                <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-2 transition-colors ${
                      post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${post.isLiked ? 'fill-current' : ''}`} />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageSquare className="h-5 w-5" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-green-500 transition-colors">
                    <Share2 className="h-5 w-5" />
                    <span>分享</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Trophy className="h-6 w-6 mr-3 text-yellow-500" />
                学习排行榜
              </h3>
              <div className="space-y-4">
                {leaderboard.map((user) => (
                  <div key={user.rank} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      user.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                      user.rank === 2 ? 'bg-gray-300 text-gray-800' :
                      user.rank === 3 ? 'bg-orange-300 text-orange-900' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {user.rank}
                    </div>
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.days}天 · {user.words}词</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <TrendingUp className="h-6 w-6 mr-3 text-purple-600" />
                我的成就
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="text-center p-3 rounded-xl bg-gradient-to-br from-yellow-50 to-orange-50 hover:from-yellow-100 hover:to-orange-100 transition-colors">
                    <div className="text-3xl mb-1">{achievement.badgeUrl}</div>
                    <p className="text-xs font-semibold text-gray-700">{achievement.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Community;
