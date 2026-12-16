import { TRAINERS } from './utils/constants';

export default function Trainers({ onSelectTrainer }) {
  return (
    <section id="trainers" className="trainers">
      <div className="container">
        <div className="section-header reveal">
          <h2 className="section-title">Our Trainers</h2>
          <p className="section-subtitle">
            Dedicated to helping you achieve your fitness goals with
            personalized guidance and motivation.
          </p>
        </div>

        <div className="trainers__grid">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="trainer-card reveal"
              onClick={() => onSelectTrainer(trainer)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectTrainer(trainer);
                }
              }}
            >
              <div className="trainer-card__arch">
                <div className="trainer-card__halo" aria-hidden="true" />
                <img
                  src={trainer.image}
                  srcSet={trainer.srcSet}
                  sizes="(max-width: 600px) 215px, 215px"
                  width={trainer.width}
                  height={trainer.height}
                  loading="lazy"
                  decoding="async"
                  alt={`${trainer.name} - ${trainer.role}`}
                  className="trainer-card__image"
                />
              </div>

              <div className="trainer-card__pill">
                <h3 className="trainer-card__name">{trainer.name}</h3>
                <p className="trainer-card__role">{trainer.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
