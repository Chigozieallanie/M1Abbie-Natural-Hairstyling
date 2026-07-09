import React, { useState, useEffect } from 'react';

const whatsappNumber = '+256779232612';
const STORAGE_KEY = 'miabbie_last_request';

export default function Contact() {
  const [step, setStep] = useState('form'); // 'form' | 'review' | 'sent'
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [hasSavedRequest, setHasSavedRequest] = useState(false);

  // Load any previously submitted request so it can be reviewed/edited again
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setFormData(JSON.parse(saved));
        setHasSavedRequest(true);
      }
    } catch {
      // ignore malformed storage
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReview = (e) => {
    e.preventDefault();
    setStep('review');
  };

  const handleEdit = () => {
    setStep('form');
  };

  const handleConfirmSend = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    setHasSavedRequest(true);

    const messageTemplate =
      `Hello Miabbie! %0A%0A` +
      `*New Inquiry from Website*%0A` +
      `--------------------------%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Message:* ${formData.message}`;

    window.open(`https://wa.me/${whatsappNumber}?text=${messageTemplate}`, '_blank');
    setStep('sent');
  };

  const handleStartNew = () => {
    setFormData({ name: '', phone: '', message: '' });
    localStorage.removeItem(STORAGE_KEY);
    setHasSavedRequest(false);
    setStep('form');
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrapper">
        <div className="contact-header">
          <h2>Contact Miabbie</h2>
          <div className="gold-accent"></div>
          <p>Book your appointment or inquire about our services in Kampala.</p>
        </div>

        {hasSavedRequest && step === 'form' && (
          <div className="mb-contact-banner">
            This is your last request. Update anything that's changed, then
            review and send again.
          </div>
        )}

        {step === 'form' && (
          <form className="contact-form" onSubmit={handleReview}>
            <div className="input-row">
              <div className="input-group">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder=" "
                  value={formData.name}
                  onChange={handleInputChange}
                />
                <label>Full Name</label>
              </div>

              <div className="input-group">
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder=" "
                  value={formData.phone}
                  onChange={handleInputChange}
                />
                <label>Phone Number (WhatsApp)</label>
              </div>
            </div>

            <div className="input-group">
              <textarea
                name="message"
                rows="5"
                required
                placeholder=" "
                value={formData.message}
                onChange={handleInputChange}
              />
              <label>Which appointment are you booking for?</label>
            </div>

            <button className="submit-btn" type="submit">
              Review Request
            </button>
          </form>
        )}

        {step === 'review' && (
          <div className="mb-contact-review">
            <h3>Review your request</h3>
            <p className="mb-contact-review-hint">
              Double-check the details below before sending. You can still
              change anything.
            </p>

            <dl className="mb-contact-review-list">
              <div className="mb-contact-review-row">
                <dt>Name</dt>
                <dd>{formData.name}</dd>
              </div>
              <div className="mb-contact-review-row">
                <dt>Phone</dt>
                <dd>{formData.phone}</dd>
              </div>
              <div className="mb-contact-review-row">
                <dt>Appointment</dt>
                <dd>{formData.message}</dd>
              </div>
            </dl>

            <div className="mb-contact-review-actions">
              <button className="mb-contact-edit-btn" onClick={handleEdit}>
                Edit Details
              </button>
              <button className="submit-btn" onClick={handleConfirmSend}>
                Confirm &amp; Send via WhatsApp
              </button>
            </div>
          </div>
        )}

        {step === 'sent' && (
          <div className="mb-contact-review">
            <h3>Request sent</h3>
            <p className="mb-contact-review-hint">
              Your request opened in WhatsApp. If your appointment changes,
              come back here anytime to edit and resend it.
            </p>

            <div className="mb-contact-review-actions">
              <button className="mb-contact-edit-btn" onClick={handleEdit}>
                Edit This Request
              </button>
              <button className="submit-btn" onClick={handleStartNew}>
                Start a New Request
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
