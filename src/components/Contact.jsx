import { useEffect, useState } from 'react';

export default function ContactModal({ modalState, onClose, onBookTrainerOrService }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    goal: modalState?.presetGoal || 'Personal Training',
    preferredTime: 'Morning (6AM – 10AM)',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!modalState) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalState, onClose]);

  if (!modalState) return null;

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          aria-label="Close modal"
          onClick={onClose}
        >
          ×
        </button>

        {modalState.type === 'book' && (
          <div className="modal-body">
            <span className="modal-eyebrow">FREE DISCOVERY CALL</span>
            <h3 className="modal-title">Start Your FitBegin Journey</h3>
            <p className="modal-subtitle">
              Book a 1-on-1 intro consultation &amp; complimentary studio tour
              with a certified coach.
            </p>

            {submitted ? (
              <div className="modal-success">
                <h4>Consultation Confirmed!</h4>
                <p>
                  Thanks, <strong>{formData.name}</strong>! We sent calendar
                  details for <strong>{formData.goal}</strong> ({formData.preferredTime})
                  to <strong>{formData.email}</strong>.
                </p>
                <button type="button" className="modal-primary-btn" onClick={onClose}>
                  Done
                </button>
              </div>
            ) : (
              <form className="modal-form" onSubmit={handleBookingSubmit}>
                <label className="modal-field">
                  <span>Full Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </label>

                <label className="modal-field">
                  <span>Email Address</span>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </label>

                <label className="modal-field">
                  <span>Primary Focus</span>
                  <select
                    value={formData.goal}
                    onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                  >
                    <option>Personal Training</option>
                    <option>Assessment</option>
                    <option>Group Fitness Classes</option>
                    <option>Nutrition Coaching</option>
                    <option>Full Club Membership</option>
                  </select>
                </label>

                <label className="modal-field">
                  <span>Preferred Time</span>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredTime: e.target.value })
                    }
                  >
                    <option>Morning (6AM – 10AM)</option>
                    <option>Midday (11AM – 3PM)</option>
                    <option>Evening (4PM – 8PM)</option>
                  </select>
                </label>

                <button type="submit" className="modal-primary-btn">
                  Confirm Free Consultation
                </button>
              </form>
            )}
          </div>
        )}

        {modalState.type === 'service' && modalState.data && (
          <div className="modal-body">
            <span className="modal-eyebrow">{modalState.data.duration}</span>
            <h3 className="modal-title">
              {modalState.data.title.replace('\n', ' ')}
            </h3>
            <p className="modal-subtitle">{modalState.data.summary}</p>
            <ul className="modal-highlights">
              {modalState.data.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <button
              type="button"
              className="modal-primary-btn"
              onClick={() =>
                onBookTrainerOrService(modalState.data.title.replace('\n', ' '))
              }
            >
              Book This Program
            </button>
          </div>
        )}

        {modalState.type === 'trainer' && modalState.data && (
          <div className="modal-body">
            <div className="modal-trainer-head">
              <img
                src={modalState.data.image}
                width={modalState.data.width}
                height={modalState.data.height}
                loading="lazy"
                decoding="async"
                alt={modalState.data.name}
                className="modal-trainer-avatar"
              />
              <div>
                <span className="modal-eyebrow">{modalState.data.experience}</span>
                <h3 className="modal-title">{modalState.data.name}</h3>
                <p className="modal-trainer-role">{modalState.data.role}</p>
              </div>
            </div>
            <p className="modal-subtitle">
              <strong>Specialty:</strong> {modalState.data.specialty}
            </p>
            <div className="modal-certs">
              {modalState.data.certifications.map((cert) => (
                <span key={cert} className="modal-cert-pill">
                  {cert}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="modal-primary-btn"
              onClick={() =>
                onBookTrainerOrService(`Session with ${modalState.data.name}`)
              }
            >
              Train with {modalState.data.name.split(' ')[0]}
            </button>
          </div>
        )}

        {modalState.type === 'article' && modalState.data && (
          <div className="modal-body">
            <span className="modal-eyebrow">
              {modalState.data.category || 'Fitness Journal'} ·{' '}
              {modalState.data.date || '2024'} ·{' '}
              {modalState.data.readTime || '5 min read'}
            </span>
            <h3 className="modal-title">{modalState.data.title}</h3>
            {modalState.data.image && (
              <img
                src={modalState.data.image}
                width={modalState.data.width}
                height={modalState.data.height}
                loading="lazy"
                decoding="async"
                alt={modalState.data.title}
                className="modal-article-img"
              />
            )}
            <div className="modal-article-body">
              {(modalState.data.body || []).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
