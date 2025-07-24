import { firestore } from "@/firebaseConfig";
import { Event } from "@/types/Event";
import { addDoc, collection, doc, getDoc, getDocs, orderBy, query, Timestamp, where } from "firebase/firestore";
import { addCurrentUserPoints, completeEventForCurrentUser, getCurrentUserEvents } from "./userService";
import { PointActivity } from "@/constants/pointActivity";

export const getUpcomingEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();
    
    // Get user's subscribed events
    const userEvents = await getCurrentUserEvents();
    const subscribedEventIds = userEvents
      .filter(userEvent => !userEvent.completed)
      .map(userEvent => userEvent.eventId);
    
    if (subscribedEventIds.length === 0) {
      return [];
    }
    
    const eventsCollection = collection(firestore, "events");
    const q = query(
      eventsCollection,
      where("date", ">", now),
      orderBy("date", "asc")
    );
    
    const querySnapshot = await getDocs(q);
    const events: Event[] = [];
    
    querySnapshot.forEach((doc) => {
      // Only include events the user is subscribed to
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
    
    console.log("Fetched upcoming events:", events.length);
    return events;
  } catch (error) {
    console.error("Error fetching upcoming events:", error);
    return [];
  }
};

export const getAllEvents = async (): Promise<Event[]> => {
  try {
    const eventsCollection = collection(firestore, "events");
    const q = query(eventsCollection, orderBy("date", "asc"));
    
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
    console.error("Error fetching all events:", error);
    return [];
  }
};

export const createEvent = async (event: Omit<Event, "id">): Promise<string> => {
  try {
    console.log("Creating event:", { title: event.title, date: event.date });
    
    const eventsCollection = collection(firestore, "events");
    const eventData = {
      title: event.title,
      description: event.description,
      location: event.location,
      date: Timestamp.fromDate(event.date),
      members: event.members || [],
      tags: event.tags || [],
      reward: event.reward,
      college: event.college,
    };
    
    const docRef = await addDoc(eventsCollection, eventData);
    console.log("Event created with ID:", docRef.id);
    return docRef.id;
  } catch (error) {
    console.error("Error creating event:", error);
    throw error;
  }
};

export const getEventById = async (eventId: string): Promise<Event | null> => {
  try {
    const eventDoc = await getDoc(doc(firestore, "events", eventId));
    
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
    console.error("Error fetching event by ID:", error);
    return null;
  }
};

export const getCompletedEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();
    
    // Get user's subscribed events (all of them, regardless of completion status)
    const userEvents = await getCurrentUserEvents();
    const subscribedEventIds = userEvents.map(userEvent => userEvent.eventId);
    
    if (subscribedEventIds.length === 0) {
      return [];
    }
    
    const eventsCollection = collection(firestore, "events");
    const q = query(
      eventsCollection,
      where("date", "<", now),
      orderBy("date", "desc")
    );
    
    const querySnapshot = await getDocs(q);
    const events: Event[] = [];
    
    querySnapshot.forEach((doc) => {
      // Only include events the user is subscribed to that are in the past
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
    
    console.log("Fetched completed events:", events.length);
    return events;
  } catch (error) {
    console.error("Error fetching completed events:", error);
    return [];
  }
};

export const getNewEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();
    
    // Get user's subscribed events
    const userEvents = await getCurrentUserEvents();
    const subscribedEventIds = userEvents.map(userEvent => userEvent.eventId);
    
    const eventsCollection = collection(firestore, "events");
    const q = query(
      eventsCollection,
      where("date", ">", now),
      orderBy("date", "asc")
    );
    
    const querySnapshot = await getDocs(q);
    const events: Event[] = [];
    
    querySnapshot.forEach((doc) => {
      // Only include events the user is NOT subscribed to (new events they can join)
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
    
    console.log("Fetched new events:", events.length);
    return events;
  } catch (error) {
    console.error("Error fetching new events:", error);
    return [];
  }
};

export const getCategorizedEvents = async () => {
  try {
    // First, check and complete any past events that should be marked as complete
    await checkAndCompleteEvents();
    
    const [upcoming, newEvents, completed] = await Promise.all([
      getUpcomingEvents(),
      getNewEvents(),
      getCompletedEvents()
    ]);
    
    return {
      upcoming,
      new: newEvents,
      completed
    };
  } catch (error) {
    console.error("Error fetching categorized events:", error);
    return {
      upcoming: [],
      new: [],
      completed: []
    };
  }
};

/**
 * Checks for completed events and automatically marks them as complete in the user's events,
 * awarding points for newly completed events.
 * 
 * @returns {Promise<number>} The number of events that were newly marked as complete.
 */
export const checkAndCompleteEvents = async (): Promise<number> => {
  try {
    const now = Timestamp.now();
    
    // Get user's subscribed events
    const userEvents = await getCurrentUserEvents();
    
    if (userEvents.length === 0) {
      return 0;
    }
    
    // Get all events that are in the past and user is subscribed to but not marked complete
    const incompleteUserEvents = userEvents.filter(userEvent => !userEvent.completed);
    const incompleteEventIds = incompleteUserEvents.map(userEvent => userEvent.eventId);
    
    if (incompleteEventIds.length === 0) {
      return 0;
    }
    
    // Fetch the actual event data to check dates and get reward points
    const eventsToComplete: { eventId: string; reward: number }[] = [];
    
    for (const eventId of incompleteEventIds) {
      const event = await getEventById(eventId);
      if (event && Timestamp.fromDate(event.date).toMillis() < now.toMillis()) {
        eventsToComplete.push({
          eventId: eventId,
          reward: event.reward
        });
      }
    }
    
    if (eventsToComplete.length === 0) {
      return 0;
    }
    
    // Mark events as complete and award points
    let completedCount = 0;
    for (const { eventId, reward } of eventsToComplete) {
      try {
        // Mark event as complete
        await completeEventForCurrentUser(eventId);
        
        // Award points
        await addCurrentUserPoints(reward, PointActivity.Events);
        
        completedCount++;
        console.log(`Completed event ${eventId} and awarded ${reward} points`);
      } catch (error) {
        console.error(`Error completing event ${eventId}:`, error);
      }
    }
    
    console.log(`Auto-completed ${completedCount} events`);
    return completedCount;
  } catch (error) {
    console.error("Error checking and completing events:", error);
    return 0;
  }
};
