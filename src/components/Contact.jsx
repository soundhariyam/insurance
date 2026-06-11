import React, { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = "Name is required";
    if (!form.email.trim())   e.email   = "Email is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSent(true);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrapper">

        {/* Left - Info Panel */}
        <div className="contact-info">
          <h2>Get In <span>Touch</span></h2>
          <p className="contact-sub">
            Have questions about our insurance plans? Our team is ready to help you
            find the perfect coverage for your needs.
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon"><FaMapMarkerAlt /></div>
              <div>
                <h4>Our Office</h4>
                <p>123, Anna Salai, Chennai,<br />Tamil Nadu – 600 002</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon"><FaPhone /></div>
              <div>
                <h4>Call Us</h4>
                <p>1800-123-4567 (Toll Free)<br />+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon"><FaEnvelope /></div>
              <div>
                <h4>Email Us</h4>
                <p>info@trustcarepro.com<br />support@trustcarepro.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon"><FaClock /></div>
              <div>
                <h4>Working Hours</h4>
                <p>Mon – Sat: 9:00 AM – 7:00 PM<br />Sunday: 10:00 AM – 4:00 PM</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right - Contact Form */}
        <div className="contact-form-card">
          {sent ? (
            <div className="contact-success">
              <div className="success-emoji">✅</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button className="contact-submit-btn" onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", message: "" }); }}>
                Send Another
              </button>
            </div>
          ) : (
            <>
              <h3 className="form-title">Send Us a Message</h3>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="cf-group">
                  <label>FULL NAME *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? "cf-error" : ""}
                  />
                  {errors.name && <span className="cf-error-text">{errors.name}</span>}
                </div>

                <div className="cf-row">
                  <div className="cf-group">
                    <label>EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="john@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={errors.email ? "cf-error" : ""}
                    />
                    {errors.email && <span className="cf-error-text">{errors.email}</span>}
                  </div>
                  <div className="cf-group">
                    <label>PHONE NUMBER</label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="cf-group">
                  <label>MESSAGE *</label>
                  <textarea
                    name="message"
                    placeholder="How can we help you?"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    className={errors.message ? "cf-error" : ""}
                  />
                  {errors.message && <span className="cf-error-text">{errors.message}</span>}
                </div>

                <button type="submit" className="contact-submit-btn">
                  ✈ &nbsp;Send Message
                </button>
              </form>
            </>
          )}
        </div>

      </div>
    </section>
  );
}

export default Contact;
