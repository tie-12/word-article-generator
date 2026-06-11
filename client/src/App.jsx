import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import ArticleDetail from './components/ArticleDetail'

function App() {
  return (
    <Router>
      <div className="app-container">
        <h1>
          <a href="/" className="title-link">英语单词文章生成器</a>
        </h1>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
