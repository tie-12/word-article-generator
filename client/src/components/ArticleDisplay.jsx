function ArticleDisplay({ article }) {
  if (!article) return null

  // 将换行符转换为段落
  const paragraphs = article.split('\n\n').filter(p => p.trim())

  return (
    <div className="article-section">
      <h2>生成的文章</h2>
      <div className="article-content">
        {paragraphs.map((paragraph, index) => (
          <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
        ))}
      </div>
    </div>
  )
}

export default ArticleDisplay
