import { useState } from 'react';
import { BLOG_ARTICLES, BLOG_CATEGORIES } from './utils/constants';
import { ArrowRightIcon, ChevronRightIcon } from './Icons';

export default function Blog({ onSelectArticle }) {
  const [activeCategory, setActiveCategory] = useState(null);

  const handleCategoryClick = (cat) => {
    setActiveCategory((prev) => (prev === cat ? null : cat));
  };

  return (
    <section id="blog" className="blog">
      <div className="container">
        <div className="blog__header reveal">
          <h2 className="blog__heading">BLOG</h2>
          <button
            type="button"
            className="outline-pill-btn outline-pill-btn--sm"
            onClick={() => onSelectArticle(BLOG_ARTICLES.featured)}
          >
            <span>Read Our Blog</span>
            <ArrowRightIcon size={13} />
          </button>
        </div>

        {/* Row 1: Featured full-width card */}
        <article
          className="blog-featured reveal"
          onClick={() => onSelectArticle(BLOG_ARTICLES.featured)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectArticle(BLOG_ARTICLES.featured);
            }
          }}
        >
          <img
            src={BLOG_ARTICLES.featured.image}
            srcSet={BLOG_ARTICLES.featured.srcSet}
            sizes="(max-width: 600px) 100vw, 1072px"
            width={BLOG_ARTICLES.featured.width}
            height={BLOG_ARTICLES.featured.height}
            loading="lazy"
            decoding="async"
            alt={BLOG_ARTICLES.featured.title}
            className="blog-featured__img"
          />
          <div className="blog-featured__tab">
            <span className="blog-featured__meta">
              {BLOG_ARTICLES.featured.category} · {BLOG_ARTICLES.featured.date}
            </span>
            <h3 className="blog-featured__title">
              {BLOG_ARTICLES.featured.title}
            </h3>
          </div>
        </article>

        {/* Row 2: 2 equal cards */}
        <div className="blog__row reveal">
          <article className="blog-lime">
            <div className="blog-lime__top">
              <h3 className="blog-lime__title">{BLOG_ARTICLES.running.title}</h3>
              <p className="blog-lime__excerpt">
                {BLOG_ARTICLES.running.excerpt}
              </p>
            </div>

            <div className="blog-lime__links">
              {BLOG_ARTICLES.running.links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  className="blog-lime__link"
                  onClick={() =>
                    onSelectArticle({
                      ...link,
                      title: link.label,
                    })
                  }
                >
                  <span>{link.label}</span>
                  <ArrowRightIcon size={14} />
                </button>
              ))}
            </div>
          </article>

          <article
            className="blog-blue"
            onClick={() => onSelectArticle(BLOG_ARTICLES.laziness)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectArticle(BLOG_ARTICLES.laziness);
              }
            }}
          >
            <h3 className="blog-blue__title">{BLOG_ARTICLES.laziness.title}</h3>
            <div className="blog-blue__media">
              <img
                src={BLOG_ARTICLES.laziness.image}
                srcSet={BLOG_ARTICLES.laziness.srcSet}
                sizes="(max-width: 820px) 100vw, 520px"
                width={BLOG_ARTICLES.laziness.width}
                height={BLOG_ARTICLES.laziness.height}
                loading="lazy"
                decoding="async"
                alt="Woman running outdoors"
                className="blog-blue__img"
              />
            </div>
          </article>
        </div>

        {/* Row 3: 2 equal cards */}
        <div className="blog__row reveal">
          <article
            className="blog-photo-card"
            onClick={() => onSelectArticle(BLOG_ARTICLES.pilates)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectArticle(BLOG_ARTICLES.pilates);
              }
            }}
          >
            <img
              src={BLOG_ARTICLES.pilates.image}
              width={BLOG_ARTICLES.pilates.width}
              height={BLOG_ARTICLES.pilates.height}
              loading="lazy"
              decoding="async"
              alt="Athletic training posture"
              className="blog-photo-card__img"
            />
            <div className="blog-photo-card__overlay" aria-hidden="true" />
            <h3 className="blog-photo-card__title">
              {BLOG_ARTICLES.pilates.title}
            </h3>
          </article>

          <div className="blog-categories">
            <div className="blog-categories__tags">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    className={`blog-tag ${isActive ? 'blog-tag--active' : ''}`}
                    onClick={() => handleCategoryClick(category)}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {activeCategory && (
              <p className="blog-categories__filter-note">
                Showing topic: <strong>{activeCategory}</strong> — click an
                article to read or click again to clear.
              </p>
            )}

            <div className="blog-categories__footer">
              <span className="blog-categories__label">View All Categories</span>
              <button
                type="button"
                className="blog-categories__btn"
                aria-label="View all blog categories"
                onClick={() => setActiveCategory(null)}
              >
                <ChevronRightIcon size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
