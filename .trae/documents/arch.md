
## 1. Architecture Design
采用前后端分离架构，前端负责界面展示和用户交互，后端通过 Supabase 提供认证和数据存储服务。

```mermaid
graph TB
  subgraph "前端层"
    A[React 应用] --> B[路由管理<br/>React Router]
    A --> C[状态管理<br/>Zustand]
    A --> D[UI组件<br/>Tailwind CSS]
  end
  
  subgraph "数据层"
    E[Supabase Auth]
    F[Supabase Database]
    G[Supabase Storage]
  end
  
  A --> E
  A --> F
  A --> G
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: Supabase (提供 Auth、Database、Storage)
- Database: Supabase (PostgreSQL)
- 状态管理: Zustand
- 路由: React Router DOM
- 图标: lucide-react

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，展示学习概览和课程推荐 |
| /courses | 课程页面，展示分级课程体系 |
| /learn/:type | 学习页面，包含各类学习模块 |
| /progress | 进度页面，追踪学习进度 |
| /community | 社区页面，用户交流和成就展示 |
| /profile | 个人中心，账号设置和个性化推荐 |
| /login | 登录页面 |
| /register | 注册页面 |

## 4. API Definitions
本项目使用 Supabase 客户端 SDK 直接与数据库交互，无需额外后端 API。

## 5. Data Model

### 5.1 Data Model Definition
```mermaid
erDiagram
  users ||--o{ learning_progress : has
  users ||--o{ achievements : earns
  courses ||--o{ lessons : contains
  lessons ||--o{ exercises : has
  users ||--o{ user_courses : enrolls
  courses ||--o{ user_courses : has

  users {
    uuid id PK
    string email
    string username
    string avatar_url
    string current_language
    int level
    json preferences
    timestamp created_at
  }

  courses {
    uuid id PK
    string language
    string title
    string description
    int level
    int duration
    string thumbnail_url
    timestamp created_at
  }

  lessons {
    uuid id PK
    uuid course_id FK
    string title
    int order
    string content
    string type
    timestamp created_at
  }

  exercises {
    uuid id PK
    uuid lesson_id FK
    string type
    json content
    int difficulty
    timestamp created_at
  }

  learning_progress {
    uuid id PK
    uuid user_id FK
    uuid course_id FK
    uuid lesson_id FK
    int completed_exercises
    int total_exercises
    float score
    timestamp last_updated
  }

  achievements {
    uuid id PK
    uuid user_id FK
    string type
    string title
    string description
    string badge_url
    timestamp earned_at
  }

  user_courses {
    uuid id PK
    uuid user_id FK
    uuid course_id FK
    string status
    timestamp enrolled_at
    timestamp completed_at
  }
```

### 5.2 Data Definition Language
```sql
-- 用户表
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  username TEXT,
  avatar_url TEXT,
  current_language TEXT DEFAULT 'en',
  level INTEGER DEFAULT 1,
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 课程表
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  language TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  level INTEGER NOT NULL,
  duration INTEGER,
  thumbnail_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 课程单元表
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL,
  title TEXT NOT NULL,
  "order" INTEGER NOT NULL,
  content TEXT,
  type TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 练习题表
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL,
  type TEXT NOT NULL,
  content JSONB NOT NULL,
  difficulty INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 学习进度表
CREATE TABLE learning_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  course_id UUID,
  lesson_id UUID,
  completed_exercises INTEGER DEFAULT 0,
  total_exercises INTEGER DEFAULT 0,
  score FLOAT DEFAULT 0,
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 成就表
CREATE TABLE achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  badge_url TEXT,
  earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 用户课程关联表
CREATE TABLE user_courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL,
  course_id UUID NOT NULL,
  status TEXT DEFAULT 'enrolled',
  enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE
);

-- 启用行级安全策略
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_courses ENABLE ROW LEVEL SECURITY;

-- 设置权限
GRANT SELECT ON courses TO anon;
GRANT SELECT ON lessons TO anon;
GRANT SELECT ON exercises TO anon;

GRANT ALL PRIVILEGES ON users TO authenticated;
GRANT ALL PRIVILEGES ON learning_progress TO authenticated;
GRANT ALL PRIVILEGES ON achievements TO authenticated;
GRANT ALL PRIVILEGES ON user_courses TO authenticated;

-- 用户表策略
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own data" ON users
  FOR UPDATE USING (auth.uid() = id);

-- 课程表策略（公开可读）
CREATE POLICY "Courses are viewable by everyone" ON courses
  FOR SELECT USING (true);

-- 学习进度策略
CREATE POLICY "Users can manage own progress" ON learning_progress
  FOR ALL USING (auth.uid() = user_id);

-- 成就策略
CREATE POLICY "Users can view own achievements" ON achievements
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own achievements" ON achievements
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 用户课程策略
CREATE POLICY "Users can manage own courses" ON user_courses
  FOR ALL USING (auth.uid() = user_id);
```

## 6. 初始化数据
```sql
-- 插入示例课程数据
INSERT INTO courses (language, title, description, level, duration, thumbnail_url) VALUES
('en', '英语入门', '适合零基础学习者的英语入门课程', 1, 30, 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400'),
('en', '英语进阶', '提升英语听说读写能力的进阶课程', 2, 45, 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400'),
('ja', '日语入门', '五十音图和基础日语学习', 1, 35, 'https://images.unsplash.com/photo-1528164344705-47542687000d?w=400'),
('ja', '日语N2备考', '日语能力考N2级别的备考课程', 3, 60, 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=400'),
('ko', '韩语入门', '韩语基础发音和常用表达', 1, 30, 'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400'),
('ko', '韩语中级', '提升韩语会话和写作能力', 2, 50, 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400');
```
