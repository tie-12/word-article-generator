import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { apiUrl } from '../config'

function ArticleDetail() {
  const { id } = useParams()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchArticle()
  }, [id])

  const fetchArticle = async () => {
    try {
      const response = await fetch(apiUrl(`/api/articles/${id}`))
      if (response.ok) {
        const data = await response.json()
        setArticle(data.article)
      } else {
        setError('文章不存在')
      }
    } catch (err) {
      setError('获取文章失败')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const hours = String(date.getHours()).padStart(2, '0')
    const minutes = String(date.getMinutes()).padStart(2, '0')
    const seconds = String(date.getSeconds()).padStart(2, '0')
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`
  }

  if (loading) {
    return <div className="loading">加载中...</div>
  }

  if (error) {
    return (
      <div className="error-page">
        <h2>错误</h2>
        <p>{error}</p>
        <Link to="/" className="back-link">返回首页</Link>
      </div>
    )
  }

  // 将换行符转换为段落
  const paragraphs = article.content.split('\n\n').filter(p => p.trim())

  return (
    <div className="article-detail">
      <Link to="/" className="back-link">← 返回首页</Link>

      <div className="detail-header">
        <h2>文章详情</h2>
        <div className="detail-time">{formatDate(article.created_at)}</div>
      </div>

      <div className="detail-words">
        <h3>输入的单词</h3>
        <div className="word-tags">
          {article.words_used.map((word, index) => (
            <span key={index} className="word-tag">{word}</span>
          ))}
        </div>
      </div>

      <div className="detail-article">
        <h3>生成的文章</h3>
        <div className="article-content">
          {paragraphs.map((paragraph, index) => (
            <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default ArticleDetail
