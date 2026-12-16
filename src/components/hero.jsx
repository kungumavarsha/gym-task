import React, { useEffect, useState } from 'react';
import { HERO_STATS } from './utils/constants';

export default function Hero() {
  const [membersCount, setMembersCount] = useState(500);
  const [trainersCount, setTrainersCount] = useState(50);

  useEffect(() => {
    let frame;
    const duration = 700;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = Math.max(0, now - start);
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setMembersCount(Math.round(500 * eased));
      setTrainersCount(Math.round(50 * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const statValues = [`${membersCount}+`, `${trainersCount}+`];

  return (
    <section id="home" className="hero">
      <div className="hero__watermark" aria-hidden="true">
        FITNESS CLUB
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line" aria-hidden="true" />
            <span>UNLEASH YOUR POTENTIAL</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-solid">Once you start</span>
            <span className="hero__title-outline">EXERCISING</span>
            <span className="hero__title-solid">Never Stop</span>
          </h1>

          <p className="hero__description">
            As soon as you start using our advanced training methodologies, you
            will see how effective and transformative they are. Start your
            journey to a healthier you today.
          </p>

          <div className="hero__stats">
            {HERO_STATS.map((stat, idx) => (
              <React.Fragment key={stat.label}>
                <div className="hero__stat">
                  <span className="hero__stat-value">{statValues[idx]}</span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
                {idx === 0 && <div className="hero__stat-divider" aria-hidden="true" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__orbit" aria-hidden="true" />
          <div className="hero__polygon" aria-hidden="true" />

          <div className="hero__shield">
            <img
              src="/images/blog-runner.jpg"
              srcSet="/images/blog-runner-sm.jpg 540w, /images/blog-runner.jpg 800w"
              sizes="(max-width: 600px) 275px, 320px"
              width={800}
              height={1200}
              fetchPriority="high"
              decoding="async"
              alt="Athletic woman training outdoors in motion"
              className="hero__athlete"
            />
            <div className="hero__shield-gloss" aria-hidden="true" />
          </div>

          <div className="hero__badge">
            <span className="hero__badge-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#D97706">
                <path d="M12 2c.7 3.2-.6 5.2-2.2 7-.9 1-1.3 2-.9 3.1.8-.4 1.4-1.2 1.7-2.2 2.2 1.3 3.7 3.6 3.7 6.1A5.8 5.8 0 0 1 8.5 22 5.8 5.8 0 0 1 3 16.2c0-3.4 2.4-6.4 5.5-8.9C10 6 11.4 4.2 12 2Z" transform="translate(3.5 0)" />
              </svg>
            </span>
            <div className="hero__badge-text">
              <strong>100%</strong>
              <span>WORKOUTS</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
