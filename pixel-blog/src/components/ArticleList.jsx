{/* Grille d'articles (avec boucle .map()) */}
import ArticleCard from './ArticleCard';

function ArticleList({ articles, onSelectArticle }) {
  return (
    <main className="container">
      <div className="blog-grid">
        {articles.map((article) => (
          <ArticleCard 
            key={article.id} 
            article={article} 
            onSelectArticle={onSelectArticle}
          />
        ))}
      </div>
    </main>
  );
}

export default ArticleList;