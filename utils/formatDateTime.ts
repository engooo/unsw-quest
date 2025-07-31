/**
 * Formats a given Date object into a readable string with weekday, date, and time.
 *
 * @param {Date} date - The Date to format.
 * @returns {string} A formatted string describing the date and time.
 */
const formatDateTime = (date: Date): string => {
  return date.toLocaleDateString('en-AU', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

export default formatDateTime;
