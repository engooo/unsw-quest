import { PointActivity } from '@/constants/pointActivity';
import { firestore } from '@/firebaseConfig';
import { Event } from '@/types/Event';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  Timestamp,
  where,
} from 'firebase/firestore';
import {
  addCurrentUserPoints,
  completeEventForCurrentUser,
  getCurrentUserEvents,
} from './userService';

const DEFAULT_EVENT_POINTS = 30;

/**
 * Fetches upcoming events for the current user.
 *
 * @returns {Promise<Event[]>} The upcoming events
 */
export const getUpcomingEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();

    const userEvents = await getCurrentUserEvents();
    const subscribedEventIds = userEvents
      .filter((userEvent) => !userEvent.completed)
      .map((userEvent) => userEvent.eventId);

    if (subscribedEventIds.length === 0) {
      return [];
    }

    const eventsCollection = collection(firestore, 'events');
    const q = query(eventsCollection, where('date', '>', now), orderBy('date', 'asc'));

    const querySnapshot = await getDocs(q);
    const events: Event[] = [];

    querySnapshot.forEach((doc) => {
      if (subscribedEventIds.includes(doc.id)) {
        const data = doc.data();
        events.push({
          id: doc.id,
          title: data.title,
          description: data.description,
          location: data.location,
          date: data.date.toDate(),
          members: data.members || [],
          tags: data.tags || [],
          reward: data.reward,
          college: data.college,
        });
      }
    });

    return events;
  } catch (error) {
    console.error('Error fetching upcoming events:', error);
    return [];
  }
};

/**
 * Fetches all events from the database.
 *
 * @returns {Promise<Event[]>} The list of all events
 */
export const getAllEvents = async (): Promise<Event[]> => {
  try {
    const eventsCollection = collection(firestore, 'events');
    const q = query(eventsCollection, orderBy('date', 'asc'));

    const querySnapshot = await getDocs(q);
    const events: Event[] = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      events.push({
        id: doc.id,
        title: data.title,
        description: data.description,
        location: data.location,
        date: data.date.toDate(),
        members: data.members || [],
        tags: data.tags || [],
        reward: data.reward,
        college: data.college,
      });
    });

    return events;
  } catch (error) {
    console.error('Error fetching all events:', error);
    return [];
  }
};

/**
 * Creates a new event.
 *
 * @param event - The event data to create
 * @returns {Promise<string>} The ID of the created event
 */
export const createEvent = async (event: Omit<Event, 'id'>): Promise<string> => {
  try {
    console.log('Creating event:', { title: event.title, date: event.date });

    const eventsCollection = collection(firestore, 'events');
    const eventData = {
      title: event.title,
      description: event.description,
      location: event.location,
      date: Timestamp.fromDate(event.date),
      members: event.members || [],
      tags: event.tags || [],
      reward: DEFAULT_EVENT_POINTS,
      college: event.college,
    };

    const docRef = await addDoc(eventsCollection, eventData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating event:', error);
    throw error;
  }
};

/**
 * Fetches an event by its ID.
 *
 * @param eventId - The ID of the event to fetch
 * @returns {Promise<Event | null>} The event data or null if not found
 */
export const getEventById = async (eventId: string): Promise<Event | null> => {
  try {
    const eventDoc = await getDoc(doc(firestore, 'events', eventId));

    if (!eventDoc.exists()) {
      return null;
    }

    const data = eventDoc.data();
    return {
      id: eventDoc.id,
      title: data.title,
      description: data.description,
      location: data.location,
      date: data.date.toDate(),
      members: data.members || [],
      tags: data.tags || [],
      reward: data.reward,
      college: data.college,
    };
  } catch (error) {
    console.error('Error fetching event by ID:', error);
    return null;
  }
};

/**
 * Fetches completed events for the current user.
 *
 * @returns {Promise<Event[]>} The completed events
 */
export const getCompletedEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();

    const userEvents = await getCurrentUserEvents();
    const subscribedEventIds = userEvents.map((userEvent) => userEvent.eventId);

    if (subscribedEventIds.length === 0) {
      return [];
    }

    const eventsCollection = collection(firestore, 'events');
    const q = query(eventsCollection, where('date', '<', now), orderBy('date', 'desc'));

    const querySnapshot = await getDocs(q);
    const events: Event[] = [];

    querySnapshot.forEach((doc) => {
      if (subscribedEventIds.includes(doc.id)) {
        const data = doc.data();
        events.push({
          id: doc.id,
          title: data.title,
          description: data.description,
          location: data.location,
          date: data.date.toDate(),
          members: data.members || [],
          tags: data.tags || [],
          reward: data.reward,
          college: data.college,
        });
      }
    });

    return events;
  } catch (error) {
    console.error('Error fetching completed events:', error);
    return [];
  }
};

/**
 * Fetches new events for the current user.
 *
 * @returns {Promise<Event[]>} The new events
 */
export const getNewEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();

    const userEvents = await getCurrentUserEvents();
    const subscribedEventIds = userEvents.map((userEvent) => userEvent.eventId);

    const eventsCollection = collection(firestore, 'events');
    const q = query(eventsCollection, where('date', '>', now), orderBy('date', 'asc'));

    const querySnapshot = await getDocs(q);
    const events: Event[] = [];

    querySnapshot.forEach((doc) => {
      if (!subscribedEventIds.includes(doc.id)) {
        const data = doc.data();
        events.push({
          id: doc.id,
          title: data.title,
          description: data.description,
          location: data.location,
          date: data.date.toDate(),
          members: data.members || [],
          tags: data.tags || [],
          reward: data.reward,
          college: data.college,
        });
      }
    });

    return events;
  } catch (error) {
    console.error('Error fetching new events:', error);
    return [];
  }
};

/**
 * Fetches categorized events for the current user.
 *
 * @param showAlert - Optional callback to show alerts
 * @returns {Promise<{ upcoming: Event[]; new: Event[]; completed: Event[] }>} The categorized events
 */
export const getCategorisedEvents = async (showAlert?: (message: string) => void) => {
  try {
    await checkAndCompleteEvents(showAlert);

    const [upcoming, newEvents, completed] = await Promise.all([
      getUpcomingEvents(),
      getNewEvents(),
      getCompletedEvents(),
    ]);

    return {
      upcoming,
      new: newEvents,
      completed,
    };
  } catch (error) {
    console.error('Error fetching categorized events:', error);
    return {
      upcoming: [],
      new: [],
      completed: [],
    };
  }
};

/**
 * Checks for completed events and automatically marks them as complete in the user's events,
 * awarding points for newly completed events.
 *
 * @param showAlert - Optional callback to show alerts when points are awarded
 * @returns {Promise<number>} The number of events that were newly marked as complete.
 */
export const checkAndCompleteEvents = async (
  showAlert?: (message: string) => void,
): Promise<number> => {
  try {
    const now = Timestamp.now();

    const userEvents = await getCurrentUserEvents();

    if (userEvents.length === 0) {
      return 0;
    }

    const incompleteUserEvents = userEvents.filter((userEvent) => !userEvent.completed);
    const incompleteEventIds = incompleteUserEvents.map((userEvent) => userEvent.eventId);

    if (incompleteEventIds.length === 0) {
      return 0;
    }

    const eventsToComplete: { eventId: string; reward: number; title: string }[] = [];

    for (const eventId of incompleteEventIds) {
      const event = await getEventById(eventId);
      if (event && Timestamp.fromDate(event.date).toMillis() < now.toMillis()) {
        eventsToComplete.push({
          eventId: eventId,
          reward: event.reward,
          title: event.title,
        });
      }
    }

    if (eventsToComplete.length === 0) {
      return 0;
    }

    let completedCount = 0;
    for (const { eventId, reward, title } of eventsToComplete) {
      try {
        await completeEventForCurrentUser(eventId);
        await addCurrentUserPoints(reward, PointActivity.Events);
        completedCount++;

        if (showAlert) {
          showAlert(`Event "${title}" completed! +${reward} points awarded! 🎉`);
        }
      } catch (error) {
        console.error(`Error completing event ${eventId}:`, error);
      }
    }

    return completedCount;
  } catch (error) {
    console.error('Error checking and completing events:', error);
    return 0;
  }
};
