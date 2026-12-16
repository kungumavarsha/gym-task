import React from 'react';
import { SERVICES } from './utils/constants';
import { ArrowUpRightIcon } from './Icons';

export default function Service({ onSelectService }) {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Services</h2>
          <p className="section-subtitle">
            Reach your health and wellness goals faster with our diverse range
            of services.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="service-card reveal"
              style={{ backgroundColor: service.cardBg }}
              onClick={() => onSelectService(service)}
            >
              <div
                className="service-card__media-ring"
                style={{ backgroundColor: service.ringBg }}
              >
                <div className="service-card__media-circle">
                  <img
                    src={service.image}
                    srcSet={service.srcSet}
                    sizes="(max-width: 600px) 280px, (max-width: 1024px) 45vw, 240px"
                    width={service.width}
                    height={service.height}
                    loading="lazy"
                    decoding="async"
                    alt={service.title.replace('\n', ' ')}
                    className="service-card__image"
                  />
                </div>
              </div>

              <div className="service-card__footer">
                <h3 className="service-card__title">
                  {service.title.split('\n').map((line, i) => (
                    <React.Fragment key={i}>
                      {line}
                      {i === 0 && service.title.includes('\n') && <br />}
                    </React.Fragment>
                  ))}
                </h3>

                <button
                  type="button"
                  className="service-card__btn"
                  aria-label={`Explore ${service.title.replace('\n', ' ')}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectService(service);
                  }}
                >
                  <ArrowUpRightIcon size={16} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
