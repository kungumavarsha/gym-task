import { TESTIMONIALS } from './utils/constants';
import { StarIcon } from './Icons';

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Testimonial</h2>
          <p className="section-subtitle">
            Trusted by thousands of active members transforming their daily
            routines with us.
          </p>
        </div>

        <div className="testimonials__grid">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="testimonial-card reveal"
              style={{ background: item.bgGradient }}
            >
              <div className="testimonial-card__sheen" aria-hidden="true" />
              <span className="testimonial-card__quote-mark" aria-hidden="true">
                “
              </span>

              <div className="testimonial-card__avatar-wrap">
                <img
                  src={item.avatar}
                  width={item.width}
                  height={item.height}
                  loading="lazy"
                  decoding="async"
                  alt={item.name}
                  className="testimonial-card__avatar"
                />
              </div>

              <p className="testimonial-card__quote">{item.quote}</p>

              <div className="testimonial-card__stars" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((star) => (
                  <StarIcon key={star} size={13} />
                ))}
              </div>

              <h3 className="testimonial-card__name">{item.name}</h3>
              <p className="testimonial-card__role">{item.role}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
