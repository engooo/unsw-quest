import { isYesterday, isToday, isTomorrow, format } from 'date-fns';

// Returns a Date type as:
//  yestoday XX:XX AM/PM if due yestoday
//  today XX:XX AM/PM if due today
//  tomorrow XX:XX AM/PM if due tomorrow
//  dd/MM/yyyy XX:XX AM/PM otherwise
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