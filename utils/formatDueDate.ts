import { isYesterday, isToday, isTomorrow, format } from 'date-fns';

/**
 * Formats a given Date object into a readible string relative to the current date.
 *
 * @param {Date} dueDate - The Date to format.
 * @returns {string} A formatted string decribing the due date.
 */
const getDueDate = (dueDate: Date): string => {
  if (isYesterday(dueDate)) {
    return `Yesterday • ${format(dueDate, 'hh:mma')}`;
  }

  if (isToday(dueDate)) {
    return `Today • ${format(dueDate, 'hh:mma')}`;
  }

  if (isTomorrow(dueDate)) {
    return `Tomorrow • ${format(dueDate, 'hh:mma')}`;
  }

  return `${format(dueDate, 'dd/MM/yyyy')} • ${format(dueDate, 'hh:mma')}`;
};

export default getDueDate;
