import { firestore, realTimeDB } from "@/firebaseConfig";
import { User } from "@/types/User";
import { getDay, getTerm, getWeek } from "@/utils/timeFilterHelpers";
import { get, onValue, ref } from "firebase/database";
import { collection, onSnapshot } from "firebase/firestore";

/**
 * Retrieves the user's points from the all-time points leaderboard.
 * @param {string} userId - The ID of the user.
 * @returns {Promise<number>} The user's points from the all-time leaderboard.
 */
export const getUserFromAllTimePointsLeaderboard = async (userId: string): Promise<number> => {
  const snapshot = await get(ref(realTimeDB, `leaderboards/allTime/users/${userId}`));
  if (!snapshot.exists()) {
    console.warn(`User with ID ${userId} does not exist in all-time leaderboard.`);
    return 0;
  }
  return snapshot.val().points ?? 0;
};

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
 * Sets up a real-time listener for daily leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToDailyLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    const day = getDay();
    return subscribeToLeaderboard(day, callback);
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
 * Sets up a real-time listener for term leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToTermLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    const term = getTerm();
    return subscribeToLeaderboard(term, callback);
};

/**
 * Sets up a real-time listener for all-time leaderboard
 * @param {Function} callback - Callback function to handle updates
 * @returns {Function} - Unsubscribe function
 */
export const subscribeToAllTimeLeaderboard = (callback: (users: User[]) => void): (() => void) => {
    return subscribeToLeaderboard('allTime', callback);
};
