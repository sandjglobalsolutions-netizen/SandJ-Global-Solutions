
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  company: '',
  service: '',
  message: '',
};

const INITIAL_ERRORS = {
  fullName: false,
  email: false,
  company: false,
  service: false,
  message: false,
};

// EmailJS Configuration
const EMAILJS_SERVICE_ID = 'service_8g9s7pa';
const EMAILJS_TEMPLATE_ID = 'template_mzxhv5n';
const EMAILJS_PUBLIC_KEY = 'tNC0B2sYrNETdjRnA';

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({
    type: '',
    text: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFeedback({
      type: '',
      text: '',
    });

    const name = form.fullName.trim();
    const email = form.email.trim();
    const company = form.company.trim();
    const service = form.service.trim();
    const message = form.message.trim();

    // Validate email
    const emailValid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    const nextErrors = {
      fullName: name.length < 2,
      email: !emailValid,
      company: company.length < 2,
      service: !service,
      message: message.length < 10,
    };

    setErrors(nextErrors);

    // Stop if validation fails
    if (Object.values(nextErrors).some(Boolean)) {
      setFeedback({
        type: 'fail',
        text: 'Please review the highlighted fields above and try submitting again.',
      });

      return;
    }

    setSubmitting(true);

    try {
      // Send enquiry using EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: name,
          fullName: name,
          email: email,
          company: company,
          service: service,
          message: message,
          time: new Date().toLocaleString(),
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      // Success message
      setFeedback({
        type: 'success',
        text: `Thank you, ${name}. Your enquiry regarding ${service} has been sent successfully! Our team will contact you soon.`,
      });

      // Reset form
      setForm(INITIAL_FORM);
      setErrors(INITIAL_ERRORS);

    } catch (error) {
      console.error('EmailJS Error:', error);

      setFeedback({
        type: 'fail',
        text: 'Unable to send your enquiry. Please try again later.',
      });

    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="container contact-grid">

        <div className="reveal">
          <div className="eyebrow no-diamond">
            Contact
          </div>

          <h2 className="section-title">
            Let&apos;s build something great together.
          </h2>

          <p className="contact-intro">
            Whether you&apos;re looking for the right talent,
            technology solutions or business support,
            let&apos;s start a conversation and explore
            how we can work together.
          </p>

          <div className="contact-info-list">

            <div className="contact-info-item">
              <div className="info-icon-box">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>

              <div className="info-meta">
                <div className="info-label">
                  Business Email
                </div>
                <div className="info-value">
                  sandjglobalsolutions@gmail.com
                </div>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon-box">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>

              <div className="info-meta">
                <div className="info-label">
                  Phone Number
                </div>
                <div className="info-value">
                  +91 94441 32412
                </div>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="info-icon-box">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>

              <div className="info-meta">
                <div className="info-label">
                  Location
                </div>
                <div className="info-value">
                  Chennai, Tamil Nadu, India
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Contact Form */}

        <form
          className="contact-form reveal"
          id="contactForm"
          noValidate
          onSubmit={handleSubmit}
        >

          <div className="form-row">

            <div className="form-group">
              <label htmlFor="fullName">
  Full Name <span className="required-star">*</span>
</label>

              <input
                type="text"
                id="fullName"
                name="fullName"
                className={`form-control${errors.fullName ? ' error' : ''}`}
                placeholder="Your full name"
                value={form.fullName}
                onChange={handleChange}
                required
              />

              <div className={`form-error${errors.fullName ? ' visible' : ''}`}>
                Please enter your full name.
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="email">
  Email Address <span className="required-star">*</span>
</label>

              <input
                type="email"
                id="email"
                name="email"
                className={`form-control${errors.email ? ' error' : ''}`}
                placeholder="you@company.com"
                value={form.email}
                onChange={handleChange}
                required
              />

              <div className={`form-error${errors.email ? ' visible' : ''}`}>
                Please enter a valid email address.
              </div>
            </div>

          </div>

          <div className="form-row">

            <div className="form-group">
              <label htmlFor="company">
  Company Name <span className="required-star">*</span>
</label>

              <input
                type="text"
                id="company"
                name="company"
                className={`form-control${errors.company ? ' error' : ''}`}
                placeholder="Your organisation"
                value={form.company}
                onChange={handleChange}
                required
              />

              <div className={`form-error${errors.company ? ' visible' : ''}`}>
                Please enter your company name.
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="service">
  Service Required <span className="required-star">*</span>
</label>

              <select
                id="service"
                name="service"
                className={`form-control${errors.service ? ' error' : ''}`}
                value={form.service}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select a service
                </option>

                <option value="Recruitment & Staffing">
                  Recruitment &amp; Staffing
                </option>

                <option value="Technology Solutions">
                  Technology Solutions
                </option>

                <option value="Business Consulting">
                  Business Process
                </option>

                <option value="Global Business Solutions">
                  Global Business Solutions
                </option>

                <option value="Talent Acquisition">
                  Talent Acquisition
                </option>

                <option value="Strategic Partnership">
                  Strategic Partnership
                </option>

              </select>

              <div className={`form-error${errors.service ? ' visible' : ''}`}>
                Please select a service.
              </div>
            </div>

          </div>

          <div className="form-group">
            <label htmlFor="message">
  Message <span className="required-star">*</span>
</label>

            <textarea
              id="message"
              name="message"
              className={`form-control${errors.message ? ' error' : ''}`}
              placeholder="Tell us about your project, staffing need, or partnership enquiry..."
              value={form.message}
              onChange={handleChange}
              required
            />

            <div className={`form-error${errors.message ? ' visible' : ''}`}>
              Please enter a brief message (at least 10 characters).
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-navy"
            id="submitBtn"
            disabled={submitting}
            style={{ opacity: submitting ? 0.7 : 1 }}
          >
            {submitting ? 'Sending...' : 'Submit Enquiry'}

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>

          <div
            className={`form-feedback${feedback.type ? ` ${feedback.type}` : ''}`}
            id="formFeedback"
            role="status"
            aria-live="polite"
          >
            {feedback.text}
          </div>

          <p className="form-note">
            Your enquiry will be sent securely to the
            SandJ Global Solutions team.
          </p>

        </form>
      </div>
    </section>
  );
}
