import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { apiUrl } from '../config'

function ArticleHistory() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchArticles()
  }, [])

  const fetchArticles = async () => {
    try {
      const response = await fetch(apiUrl('/api/articles'))
      if (response.ok) {
        const data = await response.json()
        setArticles(data.articles || [])
      }
    } catch (err) {
      console.error('获取文章历史失败:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, e) => {
    e.preventDefault()
    e.stopPropagation()

    if (!confirm('确定要删除这篇文章吗？')) {
      return
    }

    try {
      const response = await fetch(apiUrl(`/api/articles/${id}`), {
        method: 'DELETE',
      })

      if (response.ok) {
        setArticles(articles.filter(a => a.id !== id))
      }
    } catch (err) {
      console.error('删除文章失败:', err)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}`
  }

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  return (
    <div className="article-history">
      <h2>历史记录</h2>
      {articles.length === 0 ? (
        <p className="no-history">暂无历史记录</p>
      ) : (
        <div className="history-list">
          {articles.map(article => (
            <Link
              key={article.id}
              to={`/article/${article.id}`}
              className="history-item"
            >
              <div className="history-time">
                {formatDate(article.created_at)}
              </div>
              <div className="history-words">
                {article.words_used.slice(0, 5).join(', ')}
                {article.words_used.length > 5 && '...'}
              </div>
              <button
                className="delete-btn"
                onClick={(e) => handleDelete(article.id, e)}
                title="删除"
              >
                ×
              </button>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default ArticleHistory
