import { firestore } from "@/firebaseConfig";
import { getDay, getTerm, getWeek } from "@/utils/timeFilterHelpers";
import { doc, getDoc } from "firebase/firestore";

/**
 * Retrieves a specific user's daily points for the current day
 * @param {string} uid - The user's unique identifier
 * @returns {Promise<number>} - The user's daily points
 */
export const getUserDailyPoints = async (uid: string): Promise<number> => {
    try {
        const day = getDay();
        const userRef = doc(firestore, `leaderboards/${day}/users/${uid}`);
        const docSnap = await getDoc(userRef);
        
        if (docSnap.exists()) {
            return docSnap.data().points || 0;
        }
        
        return 0;
    } catch (error) {
        console.error("Error fetching user daily points:", error);
        throw error;
    }
};

/**
 * Retrieves a specific user's weekly points for the current week
 * @param {string} uid - The user's unique identifier
 * @returns {Promise<number>} - The user's weekly points
 */
export const getUserWeeklyPoints = async (uid: string): Promise<number> => {
    try {
        const week = getWeek();
        const userRef = doc(firestore, `leaderboards/${week}/users/${uid}`);
        const docSnap = await getDoc(userRef);
        
        if (docSnap.exists()) {
            return docSnap.data().points || 0;
        }
        
        return 0;
    } catch (error) {
        console.error("Error fetching user weekly points:", error);
        throw error;
    }
};

/**
 * Retrieves a specific user's term points for the current term
 * @param {string} uid - The user's unique identifier
 * @returns {Promise<number>} - The user's term points
 */
export const getUserTermPoints = async (uid: string): Promise<number> => {
    try {
        const term = getTerm();
        const userRef = doc(firestore, `leaderboards/${term}/users/${uid}`);
        const docSnap = await getDoc(userRef);
        
        if (docSnap.exists()) {
            return docSnap.data().points || 0;
        }
        
        return 0;
    } catch (error) {
        console.error("Error fetching user term points:", error);
        throw error;
    }
};
