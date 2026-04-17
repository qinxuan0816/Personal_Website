import { useState } from 'react';
import '../styles/contact.css';

const INQUIRY_OPTIONS = [
  { value: '',              label: 'Select inquiry type...' },
  { value: 'internship',    label: 'Internship opportunity' },
  { value: 'collaboration', label: 'Project collaboration'  },
  { value: 'mentorship',    label: 'Mentorship / advice'    },
  { value: 'other',         label: 'Other'                  },
];

function validateForm(fields) {
  const errors = {};
  if (!fields.firstName.trim()) errors.firstName = 'First name is required.';
  if (!fields.lastName.trim())  errors.lastName  = 'Last name is required.';

  const emailVal = fields.email.trim();
  if (!emailVal) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!fields.inquiryType) errors.inquiryType = 'Please select an inquiry type.';

  if (fields.inquiryType === 'other' && !fields.otherDetail.trim()) {
    errors.otherDetail = 'Please describe your inquiry.';
  }

  if (!fields.message.trim()) {
    errors.message = 'A message is required.';
  } else if (fields.message.trim().length < 20) {
    errors.message = 'Message must be at least 20 characters.';
  }

  return errors;
}

function ContactPage() {
  const [fields, setFields] = useState({
    firstName:   '',
    lastName:    '',
    email:       '',
    inquiryType: '',
    otherDetail: '',
    message:     '',
    newsletter:  false,
  });
  const [errors,    setErrors]    = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFields((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => { const next = { ...prev }; delete next[name]; return next; });
    }
    if (name === 'inquiryType' && value !== 'other') {
      setErrors((prev) => { const next = { ...prev }; delete next.otherDetail; return next; });
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validateForm(fields);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <>
        <section className="page-hero" aria-labelledby="contact-page-title">
          <div className="container">
            <p className="page-hero__eyebrow">Contact</p>
            <h1 className="page-hero__title" id="contact-page-title">Get in Touch</h1>
          </div>
        </section>
        <div className="contact-page">
          <div className="container">
            <div className="contact-layout">
              <div></div>
              <div className="contact-form-card">
                <div className="form-success" role="status" aria-live="polite">
                  <p className="form-success__icon" aria-hidden="true">✅</p>
                  <h2 className="form-success__title">Message sent!</h2>
                  <p className="form-success__desc">
                    Thanks for reaching out, {fields.firstName}. I'll get back to you within 2 business days.
                  </p>
                  <button
                    className="btn btn--outline"
                    onClick={() => {
                      setSubmitted(false);
                      setFields({
                        firstName: '', lastName: '', email: '',
                        inquiryType: '', otherDetail: '', message: '', newsletter: false,
                      });
                    }}
                  >
                    Send another message
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <section className="page-hero" aria-labelledby="contact-page-title">
        <div className="container">
          <p className="page-hero__eyebrow">Contact</p>
          <h1 className="page-hero__title" id="contact-page-title">Get in Touch</h1>
          <p className="page-hero__subtitle">
            Open to internship opportunities, project collaborations, and conversations about AI.
          </p>
        </div>
      </section>

      <div className="contact-page">
        <div className="container">
          <div className="contact-layout">

            <aside className="contact-info" aria-label="Contact details">
              <div>
                <h2 className="contact-info__title">Let's connect</h2>
                <p className="contact-info__desc">
                  I'm actively looking for  internships in AI Application Engineering,
                  Data Science, and ML Engineering. Reach out and let's talk.
                </p>
              </div>
              <ul className="contact-detail-list">
                <li className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">📍</span>
                  <div>
                    <p className="contact-detail__label">Location</p>
                    <p className="contact-detail__value">San Jose, CA</p>
                  </div>
                </li>
                <li className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">🎓</span>
                  <div>
                    <p className="contact-detail__label">University</p>
                    <p className="contact-detail__value">Northeastern University</p>
                  </div>
                </li>
                <li className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">💼</span>
                  <div>
                    <p className="contact-detail__label">LinkedIn</p>
                    <a
                      href="https://www.linkedin.com/in/qinxuan-song/"
                      className="contact-detail__link"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Qinxuan Song on LinkedIn"
                    >
                      linkedin.com/in/qinxuan-song
                    </a>
                  </div>
                </li>
                <li className="contact-detail">
                  <span className="contact-detail__icon" aria-hidden="true">⌨️</span>
                  <div>
                    <p className="contact-detail__label">GitHub</p>
                    <a
                      href="https://github.com/qinxuan0816/"
                      className="contact-detail__link"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Qinxuan Song on GitHub"
                    >
                      github.com/qinxuan0816
                    </a>
                  </div>
                </li>
              </ul>
            </aside>

            <div className="contact-form-card">
              <h2 className="contact-form-card__title">Send a message</h2>
              <p className="contact-form-card__subtitle">Fill out the form and I'll get back to you within 2 business days.</p>

              <form onSubmit={handleSubmit} noValidate>

                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label form-label--required" htmlFor="firstName">First name</label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      className={`form-input${errors.firstName ? ' form-input--error' : ''}`}
                      value={fields.firstName}
                      onChange={handleChange}
                      autoComplete="given-name"
                      aria-required="true"
                      aria-describedby={errors.firstName ? 'err-firstName' : undefined}
                    />
                    {errors.firstName && (
                      <span id="err-firstName" className="form-error" role="alert">⚠ {errors.firstName}</span>
                    )}
                  </div>
                  <div className="form-field">
                    <label className="form-label form-label--required" htmlFor="lastName">Last name</label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      className={`form-input${errors.lastName ? ' form-input--error' : ''}`}
                      value={fields.lastName}
                      onChange={handleChange}
                      autoComplete="family-name"
                      aria-required="true"
                      aria-describedby={errors.lastName ? 'err-lastName' : undefined}
                    />
                    {errors.lastName && (
                      <span id="err-lastName" className="form-error" role="alert">⚠ {errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label className="form-label form-label--required" htmlFor="email">Email address</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className={`form-input${errors.email ? ' form-input--error' : ''}`}
                    value={fields.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-required="true"
                    aria-describedby={errors.email ? 'err-email' : undefined}
                  />
                  {errors.email && (
                    <span id="err-email" className="form-error" role="alert">⚠ {errors.email}</span>
                  )}
                </div>

                <div className="form-field">
                  <label className="form-label form-label--required" htmlFor="inquiryType">Inquiry type</label>
                  <div className="form-select-wrap">
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      className={`form-select${errors.inquiryType ? ' form-select--error' : ''}`}
                      value={fields.inquiryType}
                      onChange={handleChange}
                      aria-required="true"
                      aria-describedby={errors.inquiryType ? 'err-inquiryType' : undefined}
                    >
                      {INQUIRY_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  {errors.inquiryType && (
                    <span id="err-inquiryType" className="form-error" role="alert">⚠ {errors.inquiryType}</span>
                  )}
                </div>

                {fields.inquiryType === 'other' && (
                  <div className="form-field form-field--conditional">
                    <label className="form-label form-label--required" htmlFor="otherDetail">Please describe your inquiry</label>
                    <input
                      id="otherDetail"
                      name="otherDetail"
                      type="text"
                      className={`form-input${errors.otherDetail ? ' form-input--error' : ''}`}
                      value={fields.otherDetail}
                      onChange={handleChange}
                      aria-required="true"
                      aria-describedby={errors.otherDetail ? 'err-otherDetail' : undefined}
                    />
                    {errors.otherDetail && (
                      <span id="err-otherDetail" className="form-error" role="alert">⚠ {errors.otherDetail}</span>
                    )}
                  </div>
                )}

                <div className="form-field">
                  <label className="form-label form-label--required" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className={`form-textarea${errors.message ? ' form-textarea--error' : ''}`}
                    value={fields.message}
                    onChange={handleChange}
                    aria-required="true"
                    aria-describedby={errors.message ? 'err-message' : undefined}
                  />
                  {errors.message && (
                    <span id="err-message" className="form-error" role="alert">⚠ {errors.message}</span>
                  )}
                </div>

                <label className="form-checkbox-wrap">
                  <input
                    type="checkbox"
                    name="newsletter"
                    className="form-checkbox"
                    checked={fields.newsletter}
                    onChange={handleChange}
                  />
                  <span className="form-checkbox-label">
                    Subscribe to occasional updates about my projects and AI research.
                  </span>
                </label>

                <button type="submit" className="form-submit">Send message</button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default ContactPage;
