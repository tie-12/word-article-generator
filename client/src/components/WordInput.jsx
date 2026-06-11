import { useState } from 'react'

function WordInput({ onGenerate, loading }) {
  const [inputValue, setInputValue] = useState('')
  const [error, setError] = useState('')

  const validateInput = (value) => {
    if (!value.trim()) {
      return { valid: false, words: [] }
    }

    // 检查是否使用逗号分隔
    // 允许的格式：word1, word2, word3 或 word1，word2，word3（中英文逗号都可以）
    const hasComma = value.includes(',') || value.includes('，')

    if (!hasComma && value.trim().split(/\s+/).length > 1) {
      // 如果有多个单词但没有逗号分隔，报错
      return { valid: false, words: [], error: '输入错误：请使用逗号分隔单词' }
    }

    // 分割单词（支持中英文逗号）
    const words = value
      .split(/[,，]/)
      .map(w => w.trim().toLowerCase())
      .filter(w => w.length > 0)

    // 验证每个单词是否只包含英文字母
    const invalidWords = words.filter(w => !/^[a-z]+$/.test(w))
    if (invalidWords.length > 0) {
      return {
        valid: false,
        words: [],
        error: `输入错误："${invalidWords.join('", "')}" 不是有效的英语单词`
      }
    }

    if (words.length === 0) {
      return { valid: false, words: [], error: '请输入至少一个单词' }
    }

    return { valid: true, words }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const result = validateInput(inputValue)

    if (!result.valid) {
      setError(result.error || '输入错误')
      return
    }

    setError('')
    onGenerate(result.words)
  }

  const handleChange = (e) => {
    setInputValue(e.target.value)
    // 清除错误信息
    if (error) {
      setError('')
    }
  }

  return (
    <form className="input-section" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className={`word-input ${error ? 'error' : ''}`}
          value={inputValue}
          onChange={handleChange}
          placeholder="输入英语单词，用逗号分隔，例如：hello, world, apple"
          disabled={loading}
        />
        <button
          type="submit"
          className="generate-btn"
          disabled={loading || !inputValue.trim()}
        >
          {loading ? '生成中...' : '生成'}
        </button>
      </div>
      {error && <div className="error-message">{error}</div>}
    </form>
  )
}

export default WordInput
