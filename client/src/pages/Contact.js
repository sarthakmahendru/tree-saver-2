import React, { useState, useRef } from 'react';
import { sanitiseInput } from '../utils/security';

// ── ACTUAL WHATSAPP GROUP LINK ────────────────────────────────────────────────
const WHATSAPP_GROUP_LINK = 'https://chat.whatsapp.com/IrHfpDxe4iUDY1rY71ZiXf';
// ───────────────────────────────────────────────────────────────────────────────

const INIT = { name: '', phone: '' };

function validateJoinForm(fields, photo) {
  const errors = {};
  if (!fields.name.trim()) errors.name = 'Please enter your name.';
  else if (fields.name.trim().length > 100) errors.name = 'Name too long.';

  const ph = fields.phone.trim();
  if (!ph) errors.phone = 'Please enter your phone number.';
  // Supports formats like +919876543210, 98765-43210, etc.
  else if (!/^[0-9+\-()\s]{10,15}$/.test(ph)) errors.phone = 'Enter a valid phone number.';

  if (photo && photo.size > 5 * 1024 * 1024) errors.photo = 'Photo must be under 5 MB.';

  return errors;
}

function Contact() {
  const [fields, setFields]     = useState(INIT);
  const [errors, setErrors]     = useState({});
  const [photo, setPhoto]       = useState(null);
  const [preview, setPreview]   = useState(null);
  const [status, setStatus]     = useState('idle'); // idle | loading | success
  const [apiError, setApiError] = useState('');
  const fileRef = useRef();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields(prev => ({ ...prev, [name]: sanitiseInput(value) }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, photo: 'Photo must be under 5 MB.' }));
      return;
    }
    setPhoto(file);
    setErrors(prev => ({ ...prev, photo: '' }));
    const reader = new FileReader();
    reader.onload = ev => setPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validateJoinForm(fields, photo);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setStatus('loading');

    try {
      const formData = new FormData();
      formData.append('name', fields.name.trim());
      formData.append('phone', fields.phone.trim());
      if (photo) {
        formData.append('photo', photo);
      }

      const res = await fetch('/api/join', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Submission failed.');
      }

      setStatus('success');
      setFields(INIT);
      setPhoto(null);
      setPreview(null);
    } catch (err) {
      setApiError(err.message || 'Network error. Please try again.');
      setStatus('idle');
    }
  };

  /* ── Success state — show WhatsApp link ── */
  if (status === 'success') {
    return (
      <div className="contact">
        {/* Scoped tablet spacing adjustments */}
        <style>{`
          @media (min-width: 601px) and (max-width: 1024px) {
            .contact {
              padding-bottom: 1rem !important;
              margin-bottom: 0rem !important;
              min-height: auto !important;
            }
            .join-success-card {
              margin-bottom: 0rem !important;
            }
          }
        `}</style>
        <div className="form-card join-success-card">
          <div className="join-success-icon">🎉</div>
          <h3 className="join-success-title">Welcome to the Family!</h3>
          <p className="join-success-sub">
            You're one step away from joining our WhatsApp community of tree savers.
            Tap the button below to enter the group.
          </p>
          <a
            href={WHATSAPP_GROUP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="whatsapp-btn"
          >
            <span className="wa-icon">
              <svg viewBox="0 0 32 32" width="22" height="22" fill="currentColor">
                <path d="M16 3C9.37 3 4 8.37 4 15c0 2.39.67 4.62 1.83 6.53L4 29l7.72-1.8A12.93 12.93 0 0 0 16 28c6.63 0 12-5.37 12-12S22.63 3 16 3zm6.44 16.72c-.27.76-1.56 1.44-2.14 1.53-.55.08-1.24.12-2-.13-.46-.15-1.05-.35-1.8-.68-3.17-1.37-5.24-4.56-5.4-4.77-.16-.21-1.3-1.73-1.3-3.3 0-1.57.82-2.34 1.12-2.66.27-.29.59-.36.79-.36.2 0 .39.002.56.01.18.01.43-.07.67.51.27.62.9 2.2.98 2.36.08.16.13.35.03.56-.1.21-.15.34-.3.52-.16.18-.33.4-.47.54-.16.15-.32.32-.14.63.18.31.8 1.32 1.72 2.13 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.41-.26.69-.16.28.1 1.78.84 2.09.99.31.15.51.22.59.35.07.12.07.72-.2 1.48z"/>
              </svg>
            </span>
            Join WhatsApp Group
          </a>
          <button className="rejoin-btn" onClick={() => setStatus('idle')}>
            ← Register Another Person
          </button>
        </div>
      </div>
    );
  }

  /* ── Form state ── */
  return (
    <div className="contact">
      {/* Scoped tablet spacing adjustments */}
      <style>{`
        @media (min-width: 601px) and (max-width: 1024px) {
          .contact {
            padding-bottom: 1rem !important;
            margin-bottom: 0rem !important;
            min-height: auto !important;
          }
          .form-card {
            margin-bottom: 0rem !important;
          }
        }
      `}</style>

      <p className="section-tag reveal">Join Us</p>
      <h2 className="section-title reveal">Become a Tree Parent</h2>
      <p className="section-sub reveal">
        Fill in your details below. After registering, you'll get a link to our
        exclusive WhatsApp community.
      </p>

      <div className="form-card reveal">
        {apiError && <div className="form-error-msg">⚠ {apiError}</div>}

        <form onSubmit={handleSubmit} noValidate>

          {/* Photo upload (optional) */}
          <div className="photo-upload-area" onClick={() => fileRef.current?.click()}>
            {preview
              ? <img src={preview} alt="preview" className="photo-preview-img" />
              : (
                <div className="photo-placeholder">
                  <span className="photo-icon">📷</span>
                  <span className="photo-label">Upload your photo</span>
                  <span className="photo-hint">Optional · Max 5 MB</span>
                </div>
              )
            }
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handlePhoto}
            />
          </div>
          {errors.photo && <span className="field-error" style={{textAlign:'center',display:'block',marginBottom:'1rem'}}>{errors.photo}</span>}

          <div className="form-group">
            <label htmlFor="name">Full Name *</label>
            <input
              id="name" name="name" type="text"
              placeholder="Your full name"
              value={fields.name}
              onChange={handleChange}
              maxLength={100}
              autoComplete="name"
            />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number *</label>
            <input
              id="phone" name="phone" type="tel"
              placeholder="+91 9876 543210"
              value={fields.phone}
              onChange={handleChange}
              maxLength={15}
              autoComplete="tel"
            />
            {errors.phone && <span className="field-error">{errors.phone}</span>}
          </div>

          <button
            type="submit"
            className="form-submit"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? '🌿 Registering…' : '🌳 Register & Get WhatsApp Link'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;