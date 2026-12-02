import { NEWS_EVENTS } from "../data/newsEvents";

export default function NewsSection() {
  return (
    <section className="news-section" id="news-events">
      <div className="container">
        <div className="news-header">
          <h2 className="section-heading section-heading-white">NEWS &amp; EVENTS</h2>
          <a href="#" className="btn btn-outline-light">
            SEE ALL
          </a>
        </div>

        <div className="news-grid">
          {NEWS_EVENTS.map((item) => (
            <a key={item.id} href="#" className="news-card">
              <img src={item.image} alt={item.alt} className="news-img" />
              <div className="news-overlay" />
              <div className="news-meta">
                <span className="news-kicker">{item.kicker}</span>
                <h3 className="news-title">{item.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
