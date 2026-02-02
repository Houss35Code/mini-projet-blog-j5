{/* Gestion centrale des states et events */}
import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ArticleList from './components/ArticleList';
import ArticleDetail from './components/ArticleDetail';
import articlesData from './data/articles.json';

function App() {
  const [articles] = useState(articlesData);
  const [selectedArticleId, setSelectedArticleId] = useState(null);

  const handleSelectArticle = (id) => {
    setSelectedArticleId(id);
  };

  const handleBackToList = () => {
    setSelectedArticleId(null);
  };

  const selectedArticle = articles.find(article => article.id === selectedArticleId);

  return (
    <>
      <Header />
      
      {selectedArticleId === null ? (
        <ArticleList 
          articles={articles} 
          onSelectArticle={handleSelectArticle}
        />
      ) : (
        <ArticleDetail 
          article={selectedArticle} 
          onBackToList={handleBackToList}
        />
      )}
    </>
  );
}

export default App;
