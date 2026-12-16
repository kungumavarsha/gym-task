import { useState } from 'react';
import { FACILITIES } from './utils/constants';
import { FacilityIcon, FacilityWatermark } from './Icons';

export default function Features() {
  const [selectedId, setSelectedId] = useState(null);

  return (
    <section id="facilities" className="facilities">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-eyebrow">WHY CHOOSE US</span>
          <h2 className="section-title">Top Facilities</h2>
          <p className="section-subtitle">
            Discover a wide range of amenities tailored to elevate your workout
            experience and support your fitness goals.
          </p>
        </div>

        <div className="facilities__grid">
          {FACILITIES.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <article
                key={item.id}
                className={`facility-card reveal ${isSelected ? 'facility-card--active' : ''}`}
                onClick={() => setSelectedId(isSelected ? null : item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(isSelected ? null : item.id);
                  }
                }}
              >
                <div className="facility-card__icon-wrap">
                  <div
                    className="facility-card__icon-back"
                    style={{ backgroundColor: item.accentBg }}
                    aria-hidden="true"
                  />
                  <div className="facility-card__icon-front">
                    <FacilityIcon type={item.iconKey} color={item.iconColor} size={20} />
                  </div>
                </div>

                <h3 className="facility-card__title">{item.title}</h3>
                <p className="facility-card__desc">{item.description}</p>

                <FacilityWatermark type={item.watermarkKey} />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
