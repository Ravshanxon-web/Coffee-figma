import "./News.css";
import news from "../news.js";

function News() {
  return (
    <section className="news">
      <h2>Update News</h2>

      <p className="news-subtitle">
        A cup of brewed coffee represents a contribution of up to 1.8 grams of
        fiber of the recommended.
      </p>

      <div className="news-cards">
        {news.map((item, index) => (
          <div className="news-card" key={index}>
            <img src={item.image} alt={item.title} />

            <div className="news-content">
              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <a href="#">Learn More ↗</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default News;