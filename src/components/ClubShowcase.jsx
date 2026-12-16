import { CLUB_GALLERY } from './utils/constants';
import { ArrowRightIcon, HeadsetIcon, PulseIcon } from './Icons';

export default function ClubShowcase({ onExplore }) {
  return (
    <section className="club-section">
      <div className="container">
        <div className="club-banner">
          <div className="club-banner__glow" aria-hidden="true" />

          <div className="club-banner__content reveal">
            <span className="club-banner__badge">Premium Fitness Equipment</span>

            <h2 className="club-banner__title">
              Build your best
              <br />
              body at our
              <br />
              <span className="club-banner__title-accent">fitness club</span>
            </h2>

            <p className="club-banner__desc">
              Discover a space designed to inspire your best self. From
              cutting-edge equipment to expert coaching, group classes, and
              recovery zones — we have everything you need to transform.
            </p>

            <button
              type="button"
              className="club-banner__cta"
              onClick={onExplore}
            >
              <span>Explore More</span>
              <ArrowRightIcon size={14} />
            </button>
          </div>

          <div className="club-banner__collage-wrap">
            <div className="club-banner__frame" aria-hidden="true" />

            <div className="club-banner__grid">
              {CLUB_GALLERY.map((photo, index) => (
                <div
                  key={photo.id}
                  className={`club-banner__tile club-banner__tile--${index + 1}`}
                >
                  <img
                    src={photo.src}
                    srcSet={photo.srcSet}
                    sizes="(max-width: 820px) 46vw, 250px"
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    alt={photo.alt}
                  />
                </div>
              ))}
            </div>

            <div className="club-float club-float--modern">
              <span className="club-float__icon club-float__icon--purple">
                <PulseIcon size={15} />
              </span>
              <div className="club-float__text">
                <strong>Modern</strong>
                <span>Equipment</span>
              </div>
            </div>

            <div className="club-float club-float--support">
              <span className="club-float__icon club-float__icon--cyan">
                <HeadsetIcon size={15} />
              </span>
              <div className="club-float__text">
                <strong>24/7</strong>
                <span>Team Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
