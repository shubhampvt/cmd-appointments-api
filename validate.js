const STATUSES = ['booked', 'completed', 'cancelled'];
const REQUIRED = ['patient_name', 'doctor', 'appointment_date'];

// Returns a list of error messages (empty list = valid).
// partial = true allows missing fields (used for updates).
function validateAppointment(body, { partial = false } = {}) {
  const errors = [];
  const data = body || {};

  for (const field of REQUIRED) {
    const value = data[field];
    if (value === undefined) {
      if (!partial) errors.push(`${field} is required`);
    } else if (typeof value !== 'string' || !value.trim()) {
      errors.push(`${field} must be a non-empty string`);
    }
  }

  if (typeof data.appointment_date === 'string' && Number.isNaN(Date.parse(data.appointment_date))) {
    errors.push('appointment_date must be a valid date (e.g. 2026-01-15T10:30:00)');
  }

  if (data.status !== undefined && !STATUSES.includes(data.status)) {
    errors.push(`status must be one of: ${STATUSES.join(', ')}`);
  }

  return errors;
}

module.exports = { validateAppointment };
