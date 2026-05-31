/**
 * security.js — Client-side input sanitisation and validation.
 *
 * NOTE: These checks are a UX convenience only.
 * The real security enforcement happens on the Node.js server.
 */

/**
 * Strip potentially harmful characters from a string
 * before it is sent to the server.
 */
export function sanitiseInput(value) {
  return String(value)
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;')
    .slice(0, 2000); // hard cap
}

/**
 * Validate form fields. Returns an object of field → error message.
 * An empty object means the form is valid.
 */
export function validateForm(fields) {
  const errors = {};

  // Name
  const name = fields.name.trim();
  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length > 100) {
    errors.name = 'Name must be under 100 characters.';
  }

  // Email
  const email = fields.email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  // Phone (optional)
  const phone = (fields.phone || '').trim();
  if (phone && !/^[0-9+\-()\s]{7,20}$/.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }

  // Subject
  const subject = fields.subject.trim();
  if (!subject) {
    errors.subject = 'Subject is required.';
  } else if (subject.length > 200) {
    errors.subject = 'Subject must be under 200 characters.';
  }

  // Message
  const message = fields.message.trim();
  if (!message) {
    errors.message = 'Message is required.';
  } else if (message.length > 2000) {
    errors.message = 'Message must be under 2000 characters.';
  }

  return errors;
}
