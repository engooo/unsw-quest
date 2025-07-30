import { auth, firestore } from "@/firebaseConfig";
import { Badge } from "@/types/Badge";
import { doc, getDoc, updateDoc, Timestamp } from "firebase/firestore";
import { addCurrentUserBadges, addCurrentUserPoints, getCurrentUserAllTasks } from "./userService";

export interface StreakData {
  currentStreak: number;
  lastTaskCompletionDate: Timestamp | null;
  streakGoal: number;
  lastStreakUpdate?: Timestamp;
}

export interface StreakReward {
  points: number;
  badges: Badge[];
  message: string;
}

/**
 * Checks if two dates are the same day.
 * @param {Date} date1 - First date
 * @param {Date} date2 - Second date
 * @returns {boolean} True if dates are the same day
 */
const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.toDateString() === date2.toDateString();
};

/**
 * Gets the last task completion date by looking at the user's completed tasks.
 * @returns {Promise<Timestamp | null>} The most recent task completion date, or null if no tasks completed
 */
const getLastTaskCompletionDate = async (): Promise<Timestamp | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const allTasks = await getCurrentUserAllTasks();
  const completedTasksWithDate = allTasks.filter(task => task.complete && task.completedDate);
  
  if (completedTasksWithDate.length > 0) {
    completedTasksWithDate.sort((a, b) => {
      const dateA = a.completedDate?.toMillis() ?? 0;
      const dateB = b.completedDate?.toMillis() ?? 0;
      return dateB - dateA;
    });
    
    return completedTasksWithDate[0].completedDate ?? null;
  }
  
  const completedTasks = allTasks.filter(task => task.complete);
  
  if (completedTasks.length > 0) {
    const userDoc = await getDoc(doc(firestore, "users", user.uid));
    if (userDoc.exists()) {
      const data = userDoc.data();
      if (data.lastTaskCompletionDate) {
        return data.lastTaskCompletionDate;
      }
    }
    
    return Timestamp.fromDate(new Date());
  }
  
  return null;
};

/**
 * Gets the current user's streak data from Firestore.
 * @returns {Promise<StreakData>} The user's streak data
 */
export const getCurrentUserStreakData = async (): Promise<StreakData> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  if (!userDoc.exists()) {
    return {
      currentStreak: 0,
      lastTaskCompletionDate: null,
      streakGoal: 5,
    };
  }

  const data = userDoc.data();
  let currentStreak = data.currentStreak ?? 0;
  const lastTaskCompletionDate = await getLastTaskCompletionDate();
  
  return {
    currentStreak,
    lastTaskCompletionDate,
    streakGoal: data.streakGoal ?? 5,
  };
};

/**
 * Updates the user's streak data in Firestore.
 * @param {Partial<StreakData>} streakData - The streak data to update
 */
export const updateUserStreakData = async (streakData: Partial<StreakData>): Promise<void> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userDocRef = doc(firestore, "users", user.uid);
  await updateDoc(userDocRef, streakData);
};

/**
 * Checks if two dates are consecutive days.
 * @param {Date} date1 - First date
 * @param {Date} date2 - Second date
 * @returns {boolean} True if dates are consecutive days
 */
const areConsecutiveDays = (date1: Date, date2: Date): boolean => {
  const day1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
  const day2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
  
  const diffTime = Math.abs(day2.getTime() - day1.getTime());
  
  const diffDays = diffTime / (1000 * 60 * 60 * 24);
  
  return diffDays === 1;
};

/**
 * Processes a task completion and updates the user's streak.
 * @returns {Promise<StreakReward | null>} Streak reward if milestone reached, null otherwise
 */
export const processTaskCompletionStreak = async (): Promise<StreakReward | null> => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error("No user is logged in!");
  }

  const userDoc = await getDoc(doc(firestore, "users", user.uid));
  const userData = userDoc.exists() ? userDoc.data() : {};
  
  const currentStreak = userData.currentStreak ?? 0;
  const streakGoal = userData.streakGoal ?? 5;
  const lastStreakUpdate = userData.lastStreakUpdate ? userData.lastStreakUpdate.toDate() : null;
  const today = new Date();
  
  if (lastStreakUpdate && isSameDay(today, lastStreakUpdate)) {
    if (currentStreak === 0) {
      await updateUserStreakData({ currentStreak: 1 });
      return null;
    }
    return null;
  }
  
  let newCurrentStreak: number;
  
  if (!lastStreakUpdate) {
    newCurrentStreak = 1;
  } else {
    if (areConsecutiveDays(lastStreakUpdate, today)) {
      newCurrentStreak = currentStreak + 1;
    } else {
      newCurrentStreak = 1;
    }
  }
  
  await updateUserStreakData({ 
    currentStreak: newCurrentStreak,
    lastStreakUpdate: Timestamp.fromDate(today)
  });

  if (newCurrentStreak >= streakGoal && newCurrentStreak % streakGoal === 0) {
    return await generateStreakReward(newCurrentStreak, streakGoal);
  }

  return null;
};

/**
 * Generates and awards streak rewards.
 * @param {number} currentStreak - Current streak count
 * @param {number} streakGoal - Streak goal that was reached
 * @returns {Promise<StreakReward>} The reward that was given
 */
const generateStreakReward = async (currentStreak: number, streakGoal: number): Promise<StreakReward> => {
  const milestoneMultiplier = Math.floor(currentStreak / streakGoal);
  const basePoints = 50;
  const bonusPoints = basePoints * milestoneMultiplier;
  
  const badges: Badge[] = [];
  let message = `Congratulations! You've completed ${currentStreak} days in a row!`;

  if (currentStreak === 5) {
    badges.push("Streak Starter");
    message += " You've earned the Streak Starter badge!";
  }

  await addCurrentUserPoints(bonusPoints, 'Streak Reward');
  if (badges.length > 0) {
    await addCurrentUserBadges(badges);
  }

  return {
    points: bonusPoints,
    badges,
    message,
  };
};
