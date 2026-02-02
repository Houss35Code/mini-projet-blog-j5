{/* Vue détaillée d'un article */}
function ArticleDetail({ article, onBackToList }) {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { 
      day: 'numeric', 
      month: 'long', 
      year: 'numeric' 
    });
  };

  return (
    <main className="container">
      <a className="back-link" onClick={onBackToList}>
        ← Retour à l'accueil
      </a>
      
      <article className="article-detail">
        <span className="category">{article.category}</span>
        <h2>{article.title}</h2>
        <p className="date">Publié le {formatDate(article.date)}</p>
        <hr />
        <p>{article.content}</p>
      </article>
    </main>
  );
}

export default ArticleDetail;