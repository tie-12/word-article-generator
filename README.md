# 英语单词文章生成器

一个用于检验英语单词学习效果的网站应用。用户输入多个英语单词，系统生成一篇包含这些单词的简单文章。

## 功能特点

- 输入多个英语单词，用逗号分隔
- 自动生成包含这些单词的英语文章
- 除输入单词外，优先使用历史单词或简单词汇
- 记录用户历史输入的单词
- 支持删除历史单词

## 技术栈

- **前端**: React + Vite
- **后端**: Node.js + Express
- **数据库**: SQLite (使用 better-sqlite3)

## 项目结构

```
word-article-generator/
├── client/                    # React 前端
│   ├── src/
│   │   ├── components/
│   │   │   ├── WordInput.jsx      # 单词输入组件
│   │   │   ├── ArticleDisplay.jsx # 文章展示组件
│   │   │   └── WordHistory.jsx    # 历史单词组件
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                    # Node.js 后端
│   ├── routes/
│   │   └── words.js           # 单词相关路由
│   ├── services/
│   │   └── articleGenerator.js # 文章生成服务
│   ├── database/
│   │   └── init.js            # 数据库初始化
│   ├── server.js              # 服务器入口
│   └── package.json
└── README.md
```

## 安装和运行

### 1. 安装后端依赖

```bash
cd server
npm install
```

### 2. 安装前端依赖

```bash
cd client
npm install
```

### 3. 启动后端服务器

```bash
cd server
npm run dev
```

服务器将在 http://localhost:3001 启动

### 4. 启动前端开发服务器

```bash
cd client
npm run dev
```

前端将在 http://localhost:5173 启动

## 使用方法

1. 在输入框中输入英语单词，用逗号分隔
   - 例如：hello, world, apple
2. 点击"生成"按钮
3. 系统会生成一篇包含这些单词的文章
4. 历史单词会显示在页面底部，可以点击删除

## API 接口

### POST /api/generate
生成文章

**请求体:**
```json
{
  "words": ["hello", "world", "apple"]
}
```

**响应:**
```json
{
  "article": "生成的文章内容...",
  "words_used": ["hello", "world", "apple", "the", "is", "a"]
}
```

### GET /api/words/history
获取历史单词列表

**响应:**
```json
{
  "words": [
    {"word": "hello", "usage_count": 5, "last_used": "2024-01-01T00:00:00.000Z"},
    {"word": "world", "usage_count": 3, "last_used": "2024-01-01T00:00:00.000Z"}
  ]
}
```

### DELETE /api/words/:word
删除指定单词

**响应:**
```json
{
  "success": true
}
```

## 后续优化

- [ ] 接入真实 AI API (OpenAI/Claude) 生成更自然的文章
- [ ] 添加单词发音功能
- [ ] 添加文章翻译功能
- [ ] 支持单词分类管理
- [ ] 添加用户账户系统
