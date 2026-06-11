const express = require('express');
const router = express.Router();
const { getDatabase, saveDatabase } = require('../database/init');
const { generateArticle } = require('../services/articleGenerator');

// POST /api/generate - 生成文章
router.post('/generate', async (req, res) => {
  try {
    const db = getDatabase();
    const { words } = req.body;

    if (!words || !Array.isArray(words) || words.length === 0) {
      return res.status(400).json({ error: '请提供有效的单词列表' });
    }

    const normalizedWords = words.map(w => w.trim().toLowerCase()).filter(w => w.length > 0);

    // 保存单词到数据库
    for (const word of normalizedWords) {
      // 检查单词是否已存在
      const existing = db.exec('SELECT id FROM words WHERE word = ?', [word]);

      if (existing.length === 0 || existing[0].values.length === 0) {
        // 插入新单词
        db.run('INSERT INTO words (word) VALUES (?)', [word]);
      }

      // 记录使用
      const wordResult = db.exec('SELECT id FROM words WHERE word = ?', [word]);
      if (wordResult.length > 0 && wordResult[0].values.length > 0) {
        const wordId = wordResult[0].values[0][0];
        db.run('INSERT INTO word_usage (word_id) VALUES (?)', [wordId]);
      }
    }

    saveDatabase();

    // 获取历史单词
    const historyResult = db.exec(`
      SELECT word FROM words
      WHERE word NOT IN (${normalizedWords.map(() => '?').join(',')})
      ORDER BY created_at DESC
      LIMIT 50
    `, normalizedWords);

    const historyWords = historyResult.length > 0
      ? historyResult[0].values.map(r => r[0])
      : [];

    // 生成文章（现在是异步调用）
    const result = await generateArticle(normalizedWords, historyWords);

    // 保存文章到数据库
    db.run('INSERT INTO articles (content, words_used) VALUES (?, ?)', [
      result.article,
      JSON.stringify(result.words_used)
    ]);

    // 获取刚插入的文章ID
    const articleIdResult = db.exec('SELECT last_insert_rowid() as id');
    const articleId = articleIdResult[0].values[0][0];

    saveDatabase();

    res.json({
      ...result,
      article_id: articleId
    });
  } catch (error) {
    console.error('生成文章错误:', error);
    res.status(500).json({ error: '生成文章时出错' });
  }
});

// GET /api/words/history - 获取历史单词
router.get('/words/history', (req, res) => {
  try {
    const db = getDatabase();

    const result = db.exec(`
      SELECT
        w.word,
        COUNT(u.id) as usage_count,
        MAX(u.used_at) as last_used
      FROM words w
      LEFT JOIN word_usage u ON w.id = u.word_id
      GROUP BY w.id
      ORDER BY last_used DESC
      LIMIT 100
    `);

    const words = result.length > 0
      ? result[0].values.map(row => ({
          word: row[0],
          usage_count: row[1],
          last_used: row[2]
        }))
      : [];

    res.json({ words });
  } catch (error) {
    console.error('获取历史单词错误:', error);
    res.status(500).json({ error: '获取历史单词时出错' });
  }
});

// GET /api/articles - 获取文章历史列表
router.get('/articles', (req, res) => {
  try {
    const db = getDatabase();

    const result = db.exec(`
      SELECT id, words_used, created_at
      FROM articles
      ORDER BY created_at DESC
      LIMIT 50
    `);

    const articles = result.length > 0
      ? result[0].values.map(row => ({
          id: row[0],
          words_used: JSON.parse(row[1] || '[]'),
          created_at: row[2]
        }))
      : [];

    res.json({ articles });
  } catch (error) {
    console.error('获取文章历史错误:', error);
    res.status(500).json({ error: '获取文章历史时出错' });
  }
});

// GET /api/articles/:id - 获取文章详情
router.get('/articles/:id', (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    const result = db.exec(`
      SELECT id, content, words_used, created_at
      FROM articles
      WHERE id = ?
    `, [id]);

    if (result.length === 0 || result[0].values.length === 0) {
      return res.status(404).json({ error: '文章不存在' });
    }

    const row = result[0].values[0];
    const article = {
      id: row[0],
      content: row[1],
      words_used: JSON.parse(row[2] || '[]'),
      created_at: row[3]
    };

    res.json({ article });
  } catch (error) {
    console.error('获取文章详情错误:', error);
    res.status(500).json({ error: '获取文章详情时出错' });
  }
});

// DELETE /api/articles/:id - 删除文章
router.delete('/articles/:id', (req, res) => {
  try {
    const db = getDatabase();
    const { id } = req.params;

    db.run('DELETE FROM articles WHERE id = ?', [id]);
    saveDatabase();

    res.json({ success: true });
  } catch (error) {
    console.error('删除文章错误:', error);
    res.status(500).json({ error: '删除文章时出错' });
  }
});

// DELETE /api/words/:word - 删除单词
router.delete('/words/:word', (req, res) => {
  try {
    const db = getDatabase();
    const { word } = req.params;
    const normalizedWord = word.toLowerCase();

    // 删除使用记录
    db.run(`
      DELETE FROM word_usage
      WHERE word_id IN (SELECT id FROM words WHERE word = ?)
    `, [normalizedWord]);

    // 删除单词
    db.run('DELETE FROM words WHERE word = ?', [normalizedWord]);

    saveDatabase();

    res.json({ success: true });
  } catch (error) {
    console.error('删除单词错误:', error);
    res.status(500).json({ error: '删除单词时出错' });
  }
});

module.exports = router;
