function WordHistory({ words, onDelete }) {
  if (!words || words.length === 0) {
    return (
      <div className="history-section">
        <h2>历史单词</h2>
        <p className="no-history">暂无历史记录</p>
      </div>
    )
  }

  return (
    <div className="history-section">
      <h2>历史单词</h2>
      <div className="word-tags">
        {words.map((wordData, index) => (
          <span key={index} className="word-tag">
            {wordData.word}
            {wordData.usage_count > 1 && (
              <span className="usage-count">({wordData.usage_count})</span>
            )}
            <button
              className="delete-btn"
              onClick={(e) => {
                e.stopPropagation()
                onDelete(wordData.word)
              }}
              title="删除"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  )
}

export default WordHistory
