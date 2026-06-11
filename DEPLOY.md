# 部署指南

## 方案：Vercel（前端）+ Railway（后端）

### 第一步：推送到 GitHub

1. 在 GitHub 上创建一个新仓库（不要初始化 README）

2. 在项目目录运行：
```bash
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/你的用户名/word-article-generator.git
git push -u origin main
```

### 第二步：部署后端到 Railway

1. 访问 https://railway.app 并用 GitHub 登录

2. 点击 "New Project" → "Deploy from GitHub repo"

3. 选择你的仓库

4. 添加环境变量：
   - `DEEPSEEK_API_KEY` = 你的 DeepSeek API Key
   - `DEEPSEEK_BASE_URL` = https://api.deepseek.com
   - `NODE_ENV` = production

5. Railway 会自动部署，完成后会给你一个 URL，类似：
   `https://xxx.up.railway.app`

6. 记下这个 URL，后面要用

### 第三步：部署前端到 Vercel

1. 访问 https://vercel.com 并用 GitHub 登录

2. 点击 "New Project" → 选择你的仓库

3. 配置设置：
   - Framework Preset: Vite
   - Root Directory: client
   - Build Command: npm run build
   - Output Directory: dist

4. 添加环境变量：
   - `VITE_API_URL` = 你的 Railway 后端 URL（如 `https://xxx.up.railway.app`）

5. 点击 "Deploy"

### 第四步：测试

部署完成后，Vercel 会给你一个前端 URL，类似：
`https://xxx.vercel.app`

打开这个 URL，测试生成文章功能。

---

## 注意事项

- Railway 免费额度：每月 500 小时
- Vercel 免费额度：无限
- 数据库使用 SQLite，存储在 Railway 的临时文件系统中
  - 如果 Railway 重启，数据会丢失
  - 如需持久化，建议升级到 PostgreSQL
