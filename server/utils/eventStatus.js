const AppError = require('./appError');

const getEventStatus = (event, now = new Date()) => {
  const status = event.status ?? 'upcoming';
  if (status === 'upcoming' && event.date_time <= now) return 'closed';
  return status;
};

const withEventStatus = (event, now) => ({ ...event, status: getEventStatus(event, now) });

const requireOpenRegistration = (event) => {
  if (getEventStatus(event) === 'upcoming') return;

  const error = new AppError('Registration is closed for this event.', 409);
  error.code = 'REGISTRATION_CLOSED';
  throw error;
};

module.exports = { getEventStatus, withEventStatus, requireOpenRegistration };
