import { useState } from 'react'
import WordInput from './WordInput'
import ArticleDisplay from './ArticleDisplay'
import ArticleHistory from './ArticleHistory'
import { apiUrl } from '../config'

function Home() {
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleGenerate = async (words) => {
    setLoading(true)
    setError(null)
    setArticle(null)

    try {
      const response = await fetch(apiUrl('/api/generate'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ words }),
      })

      if (!response.ok) {
        throw new Error('生成文章失败')
      }

      const data = await response.json()
      setArticle(data.article)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <WordInput onGenerate={handleGenerate} loading={loading} />

      {error && <div className="error-message">{error}</div>}

      {loading && <div className="loading">AI 正在生成文章，请稍候...</div>}

      {article && <ArticleDisplay article={article} />}

      <ArticleHistory />
    </>
  )
}

export default Home
