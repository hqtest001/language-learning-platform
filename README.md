
# 🌍 多语言学习平台

一个现代化的沉浸式语言学习平台，支持英语、日语、韩语等多种语言，提供丰富的互动学习功能。

## ✨ 功能特性

### 📚 分级课程体系
- 多语言课程覆盖（英语、日语、韩语等）
- 从入门到高级的完整学习路径
- 精心设计的课程内容

### 🎮 互动学习模块
- **单词记忆** - 高效的词汇学习
- **语法练习** - 互动式语法训练
- **口语跟读** - 提升口语表达能力
- **听力训练** - 增强听力理解

### 📊 学习进度追踪
- 实时学习时长统计
- 课程完成度追踪
- 单词掌握量记录
- 连续学习天数（打卡）

### 👤 用户系统
- 用户注册与登录
- 个人资料管理
- 个性化学习偏好

### 🏆 成就与社区
- 成就徽章系统
- 学习排行榜
- 社区动态分享

## 🛠️ 技术栈

- **前端框架** - React 18
- **构建工具** - Vite
- **样式框架** - Tailwind CSS
- **状态管理** - Zustand
- **路由管理** - React Router DOM
- **图标库** - Lucide React

## 🚀 快速开始

### 环境要求
- Node.js 18+
- npm 或 yarn

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

或同时启动前端和后端：

```bash
npm run dev
```

访问 http://localhost:5173 查看应用。

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 📁 项目结构

```
/workspace
├── src/
│   ├── components/
│   │   └── Navbar.tsx          # 导航栏组件
│   ├── pages/
│   │   ├── Home.tsx            # 首页
│   │   ├── Courses.tsx         # 课程页
│   │   ├── Learn.tsx           # 学习页
│   │   ├── Progress.tsx        # 进度页
│   │   ├── Community.tsx       # 社区页
│   │   ├── Profile.tsx         # 个人中心
│   │   ├── Login.tsx           # 登录页
│   │   └── Register.tsx        # 注册页
│   ├── store/
│   │   └── index.ts            # Zustand 状态管理
│   ├── App.tsx                 # 应用入口
│   ├── main.tsx                # 渲染入口
│   └── index.css               # 全局样式
├── public/                     # 静态资源
├── api/                        # API 服务
├── vite.config.ts              # Vite 配置
├── tailwind.config.js          # Tailwind 配置
├── tsconfig.json               # TypeScript 配置
└── package.json                # 项目依赖
```

## 📝 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run client:dev` | 启动前端开发服务器 |
| `npm run server:dev` | 启动后端服务器 |
| `npm run dev` | 同时启动前后端 |
| `npm run build` | 构建生产版本 |
| `npm run lint` | 运行 ESLint 检查 |
| `npm run preview` | 预览生产构建 |
| `npm run check` | 运行 TypeScript 类型检查 |

## 🎯 核心页面

1. **首页** - 学习概览、推荐课程、快速开始
2. **课程** - 浏览和筛选所有课程
3. **学习** - 互动式学习模块
4. **进度** - 学习数据和成就展示
5. **社区** - 学习社区和排行榜
6. **个人中心** - 个人资料和设置

## 📄 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

