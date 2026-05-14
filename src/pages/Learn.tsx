
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Brain, BookOpen, MessageCircle, Headphones, ArrowLeft, CheckCircle, XCircle, RefreshCcw, Mic, Play } from 'lucide-react';

function Learn() {
  const { type } = useParams();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const vocabularyWords = [
    { id: '1', word: 'Hello', definition: '你好', example: 'Hello, nice to meet you!' },
    { id: '2', word: 'Thank you', definition: '谢谢', example: 'Thank you for your help.' },
    { id: '3', word: 'Goodbye', definition: '再见', example: 'Goodbye, see you tomorrow!' }
  ];

  const grammarQuestions = [
    {
      id: '1',
      question: '选择正确的单词填空：I ___ a student.',
      options: ['is', 'am', 'are', 'be'],
      correctAnswer: 1,
      explanation: '第一人称 I 后面用 am'
    },
    {
      id: '2',
      question: '选择正确的单词填空：She ___ to school every day.',
      options: ['go', 'goes', 'going', 'went'],
      correctAnswer: 1,
      explanation: '第三人称单数一般现在时用 goes'
    }
  ];

  const speakingSentences = [
    'Hello, how are you?',
    'Nice to meet you!',
    'What is your name?'
  ];

  const listeningAudios = [
    { text: 'The weather is nice today.', transcript: 'The weather is nice today.' },
    { text: 'I would like a cup of coffee.', transcript: 'I would like a cup of coffee.' }
  ];

  const getModuleTitle = (t) => {
    switch (t) {
      case 'vocabulary': return '单词记忆';
      case 'grammar': return '语法练习';
      case 'speaking': return '口语跟读';
      case 'listening': return '听力训练';
      default: return '学习';
    }
  };

  const getModuleIcon = (t) => {
    switch (t) {
      case 'vocabulary': return Brain;
      case 'grammar': return BookOpen;
      case 'speaking': return MessageCircle;
      case 'listening': return Headphones;
      default: return BookOpen;
    }
  };

  const getModuleColor = (t) => {
    switch (t) {
      case 'vocabulary': return 'from-blue-500 to-blue-600';
      case 'grammar': return 'from-green-500 to-green-600';
      case 'speaking': return 'from-orange-500 to-orange-600';
      case 'listening': return 'from-purple-500 to-purple-600';
      default: return 'from-blue-500 to-blue-600';
    }
  };

  const Icon = getModuleIcon(type || 'vocabulary');

  const handleNext = () => {
    setCurrentIndex(prev => prev + 1);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsFlipped(false);
  };

  const handleAnswer = (index) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (type === 'grammar' && grammarQuestions[currentIndex] && index === grammarQuestions[currentIndex].correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
  };

  const renderContent = () => {
    switch (type) {
      case 'vocabulary':
        if (currentIndex >= vocabularyWords.length) {
          return (
            <div className="text-center py-12">
              <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">恭喜完成！</h2>
              <p className="text-xl text-gray-600 mb-8">你已经完成了所有单词学习</p>
              <Link to="/" className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                返回首页
              </Link>
            </div>
          );
        }
        const word = vocabularyWords[currentIndex];
        return (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-8 text-center cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
                <h3 className="text-4xl font-bold text-white mb-4">{word.word}</h3>
                <p className="text-blue-100">点击卡片查看释义</p>
              </div>
              {isFlipped && (
                <div className="p-8">
                  <div className="text-center mb-6">
                    <p className="text-3xl font-bold text-gray-900 mb-4">{word.definition}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-6 mb-6">
                    <p className="text-gray-700 italic">"{word.example}"</p>
                  </div>
                  <button onClick={handleNext} className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all">
                    下一个单词
                  </button>
                </div>
              )}
            </div>
            <div className="mt-6 flex justify-between items-center">
              <span className="text-gray-600">进度：{currentIndex + 1} / {vocabularyWords.length}</span>
              <div className="flex gap-2">
                {vocabularyWords.map((_, i) => (
                  <div key={i} className={`w-3 h-3 rounded-full ${i <= currentIndex ? 'bg-blue-500' : 'bg-gray-300'}`} />
                ))}
              </div>
            </div>
          </div>
        );

      case 'grammar':
        if (currentIndex >= grammarQuestions.length) {
          return (
            <div className="text-center py-12">
              <CheckCircle className="h-24 w-24 text-green-500 mx-auto mb-6" />
              <h2 className="text-3xl font-bold text-gray-900 mb-4">练习完成！</h2>
              <p className="text-xl text-gray-600 mb-8">你的得分：{score} / {grammarQuestions.length}</p>
              <Link to="/" className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
                返回首页
              </Link>
            </div>
          );
        }
        const question = grammarQuestions[currentIndex];
        return (
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">{question.question}</h3>
              <div className="space-y-4 mb-8">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(index)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      isAnswered
                        ? index === question.correctAnswer
                          ? 'border-green-500 bg-green-50'
                          : index === selectedAnswer
                          ? 'border-red-500 bg-red-50'
                          : 'border-gray-200 bg-gray-50'
                        : selectedAnswer === index
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center">
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold mr-4 ${
                        isAnswered
                          ? index === question.correctAnswer
                            ? 'bg-green-500 text-white'
                            : index === selectedAnswer
                            ? 'bg-red-500 text-white'
                            : 'bg-gray-200 text-gray-600'
                          : selectedAnswer === index
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="text-lg">{option}</span>
                      {isAnswered && index === question.correctAnswer && (
                        <CheckCircle className="h-6 w-6 text-green-500 ml-auto" />
                      )}
                      {isAnswered && index === selectedAnswer && index !== question.correctAnswer && (
                        <XCircle className="h-6 w-6 text-red-500 ml-auto" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              {isAnswered && (
                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <p className="text-blue-800 font-medium mb-2">解析：</p>
                  <p className="text-blue-700">{question.explanation}</p>
                </div>
              )}
              {isAnswered && (
                <button onClick={handleNext} className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all">
                  下一题
                </button>
              )}
            </div>
            <div className="mt-6 flex justify-between items-center">
              <span className="text-gray-600">得分：{score} / {currentIndex + 1}</span>
              <span className="text-gray-600">进度：{currentIndex + 1} / {grammarQuestions.length}</span>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">学习模块</h2>
            <p className="text-xl text-gray-600 mb-8">更多学习内容即将推出！</p>
            <Link to="/" className="inline-flex items-center px-8 py-4 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700">
              返回首页
            </Link>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-orange-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8">
          <ArrowLeft className="h-5 w-5 mr-2" />
          返回首页
        </Link>
        <div className="text-center mb-12">
          <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${getModuleColor(type || 'vocabulary')} mb-4`}>
            <Icon className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900">{getModuleTitle(type || 'vocabulary')}</h1>
        </div>
        {renderContent()}
      </div>
    </div>
  );
}

export default Learn;
