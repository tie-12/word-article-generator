/**
 * 文章生成服务 - 使用 DeepSeek API
 */

const OpenAI = require('openai');

// 初始化 DeepSeek 客户端（兼容 OpenAI 格式）
const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com',
});

/**
 * 生成文章
 * @param {string[]} inputWords - 用户输入的单词
 * @param {string[]} historyWords - 历史输入的单词
 * @returns {object} - 包含文章内容和使用的单词
 */
async function generateArticle(inputWords, historyWords = []) {
  // 构建提示词
  const prompt = buildPrompt(inputWords, historyWords);

  try {
    const response = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: '你是一位英语教学专家，擅长为英语学习者创建简单易懂的学习材料。'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const article = response.choices[0].message.content;

    return {
      article,
      words_used: inputWords
    };
  } catch (error) {
    console.error('DeepSeek API 调用失败:', error);
    // 如果 API 调用失败，回退到模板生成
    return generateFromTemplate(inputWords, historyWords);
  }
}

/**
 * 构建提示词
 */
function buildPrompt(inputWords, historyWords) {
  const wordList = inputWords.join(', ');
  const historyList = historyWords.length > 0
    ? `\n用户以前学过的单词：${historyWords.slice(0, 20).join(', ')}`
    : '';

  return `请为英语学习者写一篇简单的英语短文，要求如下：

1. 必须包含以下单词：${wordList}
2. 除了上述单词外，尽量使用用户以前学过的单词，或者使用最简单的英语词汇（小学级别的词汇）
3. 文章长度：3-5个段落
4. 文章内容要有趣、易懂，适合英语初学者阅读
5. 请将需要学习的目标单词用 <strong> 标签包裹，例如：<strong>hello</strong>
${historyList}

请直接输出文章内容，不需要其他说明。`;
}

/**
 * 模板生成（备用方案）
 */
function generateFromTemplate(inputWords, historyWords = []) {
  const simpleWords = [
    'the', 'a', 'an', 'is', 'are', 'was', 'have', 'has', 'do', 'does',
    'will', 'would', 'can', 'could', 'i', 'you', 'he', 'she', 'it', 'we',
    'my', 'your', 'his', 'her', 'its', 'in', 'on', 'at', 'to', 'for',
    'and', 'but', 'or', 'not', 'very', 'good', 'bad', 'big', 'small',
    'like', 'want', 'need', 'know', 'think', 'see', 'look', 'make', 'come', 'go'
  ];

  const words = [...inputWords];
  while (words.length < 8) {
    const randomWord = simpleWords[Math.floor(Math.random() * simpleWords.length)];
    if (!words.includes(randomWord)) {
      words.push(randomWord);
    }
  }

  const article = `Today I want to talk about <strong>${words[0]}</strong>. It is very important in our daily life. When we <strong>${words[1]}</strong>, we often think about <strong>${words[0]}</strong>.

Let me tell you a story about <strong>${words[2]}</strong>. Once upon a time, there was a person who loved to <strong>${words[3]}</strong>. Every day, they would think about <strong>${words[2]}</strong>.

In conclusion, <strong>${words[4]}</strong> and <strong>${words[5]}</strong> are both important. We should always remember to <strong>${words[6]}</strong> when we can. Life is beautiful when we understand these words.`;

  return {
    article,
    words_used: words.slice(0, inputWords.length + 3)
  };
}

module.exports = { generateArticle };
