{/* Carte individuelle (avec props) */}
function ArticleCard({ article, onSelectArticle }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <article className="card" onClick={() => onSelectArticle(article.id)}>
      <span className="category">{article.category}</span>
      <h3>{article.title}</h3>
      <p className="date">{formatDate(article.date)}</p>
      <p>{article.excerpt}</p>
      <span className="btn">Lire la suite →</span>
    </article>
  );
}

export default ArticleCard;