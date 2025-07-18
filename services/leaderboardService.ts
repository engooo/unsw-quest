import { firestore, realTimeDB } from "@/firebaseConfig";
import { CollegeLeaderboard } from "@/types/CollegeLeaderboard";
import { User } from "@/types/User";
import { getDay, getTerm, getWeek } from "@/utils/timeFilterHelpers";
import { onValue, ref } from "firebase/database";
import { collection, onSnapshot } from "firebase/firestore";

/**
 * Sets up a real-time listener for a specific time period leaderboard
 * @param {string} timePeriod - The time period (day, week, or term)
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToLeaderboard = (timePeriod: string, callback: (users: User[]) => void): (() => void) => {
    const leaderboardRef = ref(realTimeDB, `leaderboards/${timePeriod}/users`);
    const usersCollection = collection(firestore, "users");
    
    let leaderboardData: any = {};
    let usersData: { [key: string]: User } = {};
    let leaderboardUnsubscribe: (() => void) | null = null;
    let usersUnsubscribe: (() => void) | null = null;
    
    const mergeAndCallback = () => {
        
        const mergedUsers: User[] = [];
        
        Object.keys(leaderboardData).forEach(uid => {
            const userData = usersData[uid];
            if (userData) {
                mergedUsers.push({
                    ...userData,
                    points: leaderboardData[uid].points || 0
                });
            } else {
                console.log(`No user data found for uid: ${uid}`);
            }
        });
        
        callback(mergedUsers);
    };
    
    leaderboardUnsubscribe = onValue(leaderboardRef, (snapshot) => {
        if (snapshot.exists()) {
            leaderboardData = snapshot.val();
        } else {
            leaderboardData = {};
        }
        mergeAndCallback();
    });
    
    usersUnsubscribe = onSnapshot(usersCollection, (snapshot) => {
        usersData = {};
        snapshot.forEach((doc) => {
            const userData = doc.data() as Omit<User, "id">;
            usersData[doc.id] = { id: doc.id, ...userData };
        });
        mergeAndCallback();
    });
    
    return () => {
        if (leaderboardUnsubscribe) {
            leaderboardUnsubscribe();
        }
        if (usersUnsubscribe) {
            usersUnsubscribe();
        }
    };
};

/**
 * Sets up a real-time listener for a specific time period college leaderboard
 * @param {string} timePeriod - The time period (day, week, or term)
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToCollegeLeaderboard = (
  timePeriod: string,
  callback: (colleges: CollegeLeaderboard[]) => void
): (() => void) => {
  const collegesRef = ref(realTimeDB, `leaderboards/${timePeriod}/colleges`);

  const unsubscribe = onValue(collegesRef, (snapshot) => {
    const colleges: CollegeLeaderboard[] = [];

    if (snapshot.exists()) {
      const data = snapshot.val();
      for (const name in data) {
        colleges.push({
          name,
          points: data[name].points || 0,
        });
      }
    }

    callback(colleges);
  });

  return () => unsubscribe();
};

// export const subscribeToCollegeLeaderboard = (timePeriod: string, callback: (colleges: CollegeLeaderboard[]) => void): (() => void) => {
//     const leaderboardRef = ref(realTimeDB, `leaderboards/${timePeriod}/colleges`);
    
//     let leaderboardData: any = {};
//     let collegesData: { [key: string]: CollegeLeaderboard } = {};
//     let leaderboardUnsubscribe: (() => void) | null = null;

//     const mergeAndCallback = () => {
//         const mergedColleges: CollegeLeaderboard[] = [];

//         Object.keys(leaderboardData).forEach(name => {
//             const collegeData = collegesData[name];
//             if (collegeData) {
//                 mergedColleges.push({
//                     ...collegeData,
//                     points: leaderboardData[name].points || 0
//                 });
//             } else {
//                 console.log(`No leaderboard data found for name: ${name}`);
//             }
//         });

//         callback(mergedColleges);
//     }

//     leaderboardUnsubscribe = onValue(leaderboardRef, (snapshot) => {
//         if (snapshot.exists()) {
//             leaderboardData = snapshot.val();
//         } else {
//             leaderboardData = {};
//         }
//         mergeAndCallback();
//     })

//     return () => {
//         if (leaderboardUnsubscribe) {
//             leaderboardUnsubscribe();
//         }
//     };
// };

/**
 * Sets up a real-time listener for daily leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToDailyLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    const day = getDay();
    return subscribeToLeaderboard(day, callback);
};

/**
 * Sets up a real-time listener for daily college leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToDailyCollegeLeaderboard = (callback: (colleges: CollegeLeaderboard[]) => void): (() => void) => {
    const day = getDay();
    return subscribeToCollegeLeaderboard(day, callback);
};

/**
 * Sets up a real-time listener for weekly leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToWeeklyLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    const week = getWeek();
    return subscribeToLeaderboard(week, callback);
};

/**
 * Sets up a real-time listener for weekly college leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToWeeklyCollegeLeaderboard = (callback: (colleges: CollegeLeaderboard[]) => void): (() => void) => {
    const week = getWeek();
    return subscribeToCollegeLeaderboard(week, callback);
};

/**
 * Sets up a real-time listener for term leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToTermLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    const term = getTerm();
    return subscribeToLeaderboard(term, callback);
};

/**
 * Sets up a real-time listener for term leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToTermCollegeLeaderboard = (callback: (colleges: CollegeLeaderboard[]) => void): (() => void) => {
    const term = getTerm();
    return subscribeToCollegeLeaderboard(term, callback);
};

/**
 * Sets up a real-time listener for all-time leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToAllTimeLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    return subscribeToLeaderboard('allTime', callback);
};

/**
 * Sets up a real-time listener for all-time college leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToAllTimeCollegeLeaderboard = (callback: (colleges: CollegeLeaderboard[]) => void): (() => void) => {
    return subscribeToCollegeLeaderboard('allTime', callback);
};
