import { ABOUT_HIGHLIGHTS } from './utils/constants';
import { AboutHighlightIcon, ArrowRightIcon } from './Icons';

export default function About({ onLearnMore }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-card reveal">
          <div className="about-card__orb about-card__orb--top" aria-hidden="true" />
          <div className="about-card__orb about-card__orb--bottom" aria-hidden="true" />

          <div className="about-card__content">
            <span className="about-card__pill">About Company</span>

            <h2 className="about-card__title">
              We believe in doing the right thing
            </h2>

            <p className="about-card__desc">
              Foster a supportive and inclusive environment where members can
              thrive, while always doing the right thing always.
            </p>

            <div className="about-card__highlights">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div key={item.id} className="about-highlight">
                  <div
                    className="about-highlight__icon"
                    style={{ backgroundColor: item.iconBg }}
                  >
                    <AboutHighlightIcon type={item.iconKey} color={item.iconColor} />
                  </div>
                  <h3 className="about-highlight__title">{item.title}</h3>
                  <p className="about-highlight__desc">{item.description}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="outline-pill-btn"
              onClick={onLearnMore}
            >
              <span>Learn More</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>

          <div className="about-card__media">
            <img
              src="/images/about-studio.jpg"
              srcSet="/images/about-studio-sm.jpg 540w, /images/about-studio.jpg 864w"
              sizes="(max-width: 820px) 100vw, 520px"
              width={864}
              height={1152}
              loading="lazy"
              decoding="async"
              alt="Group fitness step workout class in studio"
              className="about-card__image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
