import { format, isToday, isTomorrow, isYesterday } from 'date-fns';

/**
 * Comprehensive date and time formatting utilities.
 * All date/time formatting functions are centralized here.
 */

// ============ BASIC DATE FORMATTING ============

/**
 * Formats a Date object into a readable string with weekday, date, and time.
 * Used for event dates and general date/time display.
 *
 * @param date - The Date to format
 * @returns Formatted string like "Monday, Aug 12, 2:30 PM"
 */
export const formatDateTime = (date: Date): string => {
  return date.toLocaleDateString('en-AU', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
};

/**
 * Formats a Date object into a simple date string.
 * Used for basic date display without time.
 *
 * @param date - The Date to format
 * @returns Formatted string like "Mon Aug 12 2025"
 */
export const formatSimpleDate = (date: Date): string => {
  return date.toDateString();
};

// ============ RELATIVE DATE FORMATTING ============

/**
 * Formats a Date object into a relative string (Yesterday, Today, Tomorrow).
 * Used for due dates with relative context.
 *
 * @param dueDate - The Date to format
 * @returns Formatted string like "Today • 2:30PM" or "12/08/2025 • 2:30PM"
 */
export const formatRelativeDueDate = (dueDate: Date): string => {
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

// ============ DATE COMPARISON UTILITIES ============

/**
 * Checks if two dates are the same day.
 *
 * @param date1 - First date to compare
 * @param date2 - Second date to compare
 * @returns True if dates are on the same day
 */
export const isSameDay = (date1: Date, date2: Date): boolean => {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
};

/**
 * Checks if two dates are consecutive days.
 *
 * @param date1 - First date
 * @param date2 - Second date
 * @returns True if dates are consecutive days
 */
export const areConsecutiveDays = (date1: Date, date2: Date): boolean => {
  const day1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const day2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());

  const diffTime = Math.abs(day2.getTime() - day1.getTime());
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  return diffDays === 1;
};
