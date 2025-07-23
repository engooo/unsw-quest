import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import tz from "dayjs/plugin/timezone";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import weekOfYear from "dayjs/plugin/weekOfYear";
import isoWeek from "dayjs/plugin/isoWeek";

dayjs.extend(utc);
dayjs.extend(tz);
dayjs.extend(isSameOrAfter);
dayjs.extend(weekOfYear);
dayjs.extend(isoWeek);

// Term start dates for 2025 (O-Week)
const TERM_START_DATES = {
  1: dayjs("2025-02-10"),
  2: dayjs("2025-05-26"),
  3: dayjs("2025-09-08"),
} as const;

/**
 * Function to determine current term based on date
 * @param {dayjs.Dayjs} date - The date to check
 * @returns {number} The current term number (1, 2, or 3)
 */
const getCurrentTerm = (date: dayjs.Dayjs): number => {
  const year = date.year();
  const term3Start = TERM_START_DATES[3].year(year);
  const term2Start = TERM_START_DATES[2].year(year);
  const term1Start = TERM_START_DATES[1].year(year);
  
  if (date.isSameOrAfter(term3Start)) {
    return 3;
  } else if (date.isSameOrAfter(term2Start)) {
    return 2;
  } else if (date.isSameOrAfter(term1Start)) {
    return 1;
  } else {
    // If before term 1, consider it as term 3 of previous year
    return 3;
  }
}

/**
 * Gets the current day in the format 'daily_YYYYMMDD'
 * @returns {string} - The formatted day string
 */
export const getDay = () => {
    const now = dayjs();
    return `daily_${now.format("YYYYMMDD")}`;
};

/**
 * Gets the current week in the format 'weekly_YYYYWww'
 * @returns {string} - The formatted week string
 */
export const getWeek = () => {
    const now = dayjs();
    return `weekly_${now.format("YYYY")}W${now.isoWeek().toString().padStart(2, '0')}`;
};

/**
 * Gets the current term in the format 'term_YYYY_Tn'
 * @returns {string} - The formatted term string
 */
export const getTerm = () => {
    const now = dayjs();
    return `term_${now.year()}_${getCurrentTerm(now)}`;
};