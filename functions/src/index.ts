/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

import { setGlobalOptions } from 'firebase-functions';
import { onDocumentCreated } from 'firebase-functions/v2/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { initializeApp } from 'firebase-admin/app';
import { getDatabase, ServerValue } from 'firebase-admin/database';
import { getFirestore } from 'firebase-admin/firestore';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import tz from 'dayjs/plugin/timezone';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import weekOfYear from 'dayjs/plugin/weekOfYear';
import isoWeek from 'dayjs/plugin/isoWeek';

// Initialize Firebase Admin
initializeApp();

// Term start dates for 2025 (O-Week)
const TERM_START_DATES = {
  1: dayjs('2025-02-10'),
  2: dayjs('2025-05-26'),
  3: dayjs('2025-09-08'),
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
};

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// For cost control, you can set the maximum number of containers that can be
// running at the same time. This helps mitigate the impact of unexpected
// traffic spikes by instead downgrading performance. This limit is a
// per-function limit. You can override the limit for each function using the
// `maxInstances` option in the function's options, e.g.
// `onRequest({ maxInstances: 5 }, (req, res) => { ... })`.
// NOTE: setGlobalOptions does not apply to functions using the v1 API. V1
// functions should each use functions.runWith({ maxInstances: 10 }) instead.
// In the v1 API, each function can only serve one request per container, so
// this will be the maximum concurrent request count.
setGlobalOptions({
  maxInstances: 10,
  region: 'australia-southeast1',
});

dayjs.extend(utc);
dayjs.extend(tz);
dayjs.extend(isSameOrAfter);
dayjs.extend(weekOfYear);
dayjs.extend(isoWeek);

/**
 * Trigger to handle time buckets for point events.
 * This function updates the user's and their respective college's points in various leaderboards:
 * - All-time points
 * - Daily leaderboard
 * - Weekly leaderboard
 * - Term leaderboard
 */
export const onPointEvent = onDocumentCreated(
  {
    document: 'pointsEvents/{eventId}',
    region: 'australia-southeast1',
  },
  async (event) => {
    const data = event.data?.data();
    if (!data) {
      return;
    }
    const { uid, points, college, activity } = data as {
      uid: string;
      points: number;
      college: string;
      activity: string;
    };
    const now = dayjs().tz('Australia/Sydney');
    const daily = `daily_${now.format('YYYYMMDD')}`;
    const week = `weekly_${now.format('YYYY')}W${now.isoWeek().toString().padStart(2, '0')}`;
    const currentTerm = getCurrentTerm(now);
    const term = `term_${now.year()}_${currentTerm}`;

    const rtdb = getDatabase();
    await rtdb.ref().update({
      [`leaderboards/allTime/users/All Points/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/allTime/users/${activity}/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/allTime/colleges/All Points/${college}/points`]: ServerValue.increment(points),
      [`leaderboards/allTime/colleges/${activity}/${college}/points`]:
        ServerValue.increment(points),

      [`leaderboards/${daily}/users/All Points/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/${daily}/users/${activity}/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/${daily}/colleges/All Points/${college}/points`]:
        ServerValue.increment(points),
      [`leaderboards/${daily}/colleges/${activity}/${college}/points`]:
        ServerValue.increment(points),

      [`leaderboards/${week}/users/All Points/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/${week}/users/${activity}/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/${week}/colleges/All Points/${college}/points`]: ServerValue.increment(points),
      [`leaderboards/${week}/colleges/${activity}/${college}/points`]:
        ServerValue.increment(points),

      [`leaderboards/${term}/users/All Points/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/${term}/users/${activity}/${uid}/points`]: ServerValue.increment(points),
      [`leaderboards/${term}/colleges/All Points/${college}/points`]: ServerValue.increment(points),
      [`leaderboards/${term}/colleges/${activity}/${college}/points`]:
        ServerValue.increment(points),
    });
  },
);

/**
 * Generate a new round ID
 */
const generateNewRoundId = (): string => {
  return `round_${Date.now()}`;
}

/**
 * Scheduled function to reset the Close-up game daily
 * Runs every day at 12 AM Sydney time
 */
export const resetCloseUpGame = onSchedule(
  {
    schedule: '0 0 * * *', // 12 AM daily
    timeZone: 'Australia/Sydney',
    region: 'australia-southeast1',
  },
  async () => {
    const firestore = getFirestore();
    
    try {
      const roundDataRef = firestore.doc('closeUp/round');
      const roundDataDoc = await roundDataRef.get();
      
      if (!roundDataDoc.exists) {
        throw new Error('Close-Up round document does not exist');
      }
      
      const roundData = roundDataDoc.data()!;
      console.log('Current round ID:', roundData.roundId);
      
      // Get all available locations
      const locationsSnapshot = await firestore.collection('closeUpLocations').get();
      const allLocations = locationsSnapshot.docs.map(doc => doc.id);
      
      if (allLocations.length === 0) {
        throw new Error('No locations available in closeUpLocations collection');
      }
      
      // Choose a random location (different from current if possible)
      let newLocation: string;
      if (allLocations.length === 1) {
        newLocation = allLocations[0];
      } else {
        // Filter out current location
        const availableLocations = allLocations.filter(
          location => location !== roundData.currLocation
        );
        if (availableLocations.length > 0) {
          const randomIndex = Math.floor(Math.random() * availableLocations.length);
          newLocation = availableLocations[randomIndex];
        } else {
          // Fallback if no other locations available
          const randomIndex = Math.floor(Math.random() * allLocations.length);
          newLocation = allLocations[randomIndex];
        }
      }
      
      const newRoundId = generateNewRoundId();
    
      // Calculate next round end time (24 hours from now)
      const now = dayjs().tz('Australia/Sydney');
      const nextRoundEnd = now.add(24, 'hour').toDate();
      
      // 6. Update the config document
      await roundDataRef.update({
        roundId: newRoundId,
        currLocation: newLocation,
        roundEnd: nextRoundEnd,
      });
      
    } catch (error) {
      console.error('Error resetting Close-up game:', error);
      throw error;
    }
  }
);