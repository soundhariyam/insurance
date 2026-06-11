import React, { useState } from 'react';

function QuoteModal({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', insuranceType: '',
    coverage: '', city: '', message: ''
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const e = {};
    if (!form.name.trim())          e.name = 'Full name is required';
    if (!form.email.trim())         e.email = 'Email is required';
    if (!form.phone.trim())         e.phone = 'Phone number is required';
    if (!form.insuranceType)        e.insuranceType = 'Please select insurance type';
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  const handleClose = () => {
    setForm({ name: '', email: '', phone: '', insuranceType: '', coverage: '', city: '', message: '' });
    setErrors({});
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>

        {/* Close Button */}
        <button className="modal-close" onClick={handleClose}>✕</button>

        {submitted ? (
          <div className="modal-success">
            <div className="success-icon">✅</div>
            <h2>Thank You!</h2>
            <p>We've received your quote request. Our team will contact you within 24 hours.</p>
            <button className="form-submit-btn" style={{ marginTop: '24px' }} onClick={handleClose}>
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="modal-header">
              <h2>Get a <span>Free Quote</span></h2>
              <p>Fill in your details and we'll get back to you shortly.</p>
            </div>

            <form className="quote-form" onSubmit={handleSubmit}>

              {/* Row 1 */}
              <div className="form-row">
                <div className="form-group">
                  <label>FULL NAME *</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className={errors.name ? 'input-error' : ''}
                  />
                  {errors.name && <span className="error-text">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>EMAIL ADDRESS *</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="john@email.com"
                    value={form.email}
                    onChange={handleChange}
                    className={errors.email ? 'input-error' : ''}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>
              </div>

              {/* Row 2 */}
              <div className="form-row">
                <div className="form-group">
                  <label>PHONE NUMBER *</label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={handleChange}
                    className={errors.phone ? 'input-error' : ''}
                  />
                  {errors.phone && <span className="error-text">{errors.phone}</span>}
                </div>
                <div className="form-group">
                  <label>INSURANCE TYPE *</label>
                  <select
                    name="insuranceType"
                    value={form.insuranceType}
                    onChange={handleChange}
                    className={errors.insuranceType ? 'input-error' : ''}
                  >
                    <option value="">Select Insurance Type</option>
                    <option value="health">Health Insurance</option>
                    <option value="life">Life Insurance</option>
                    <option value="car">Car Insurance</option>
                    <option value="property">Property Insurance</option>
                    <option value="travel">Travel Insurance</option>
                  </select>
                  {errors.insuranceType && <span className="error-text">{errors.insuranceType}</span>}
                </div>
              </div>

              {/* Row 3 */}
              <div className="form-row">
                <div className="form-group">
                  <label>COVERAGE AMOUNT</label>
                  <select name="coverage" value={form.coverage} onChange={handleChange}>
                    <option value="">Select Amount</option>
                    <option value="5L">₹5 Lakhs</option>
                    <option value="10L">₹10 Lakhs</option>
                    <option value="25L">₹25 Lakhs</option>
                    <option value="50L">₹50 Lakhs</option>
                    <option value="1CR">₹1 Crore+</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>CITY</label>
                  <input
                    type="text"
                    name="city"
                    placeholder="Your city"
                    value={form.city}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Message */}
              <div className="form-group full-width">
                <label>MESSAGE</label>
                <textarea
                  name="message"
                  placeholder="Tell us about your insurance needs..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              {/* Submit */}
              <button type="submit" className="form-submit-btn">
                <span className="submit-icon">✈</span> Get Free Quote
              </button>

            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default QuoteModal;