import { Event } from "@/types/Event";
import { firestore } from "@/firebaseConfig";
import { collection, addDoc, getDocs, query, where, orderBy, Timestamp, doc, getDoc } from "firebase/firestore";

export const getUpcomingEvents = async (): Promise<Event[]> => {
  try {
    const now = Timestamp.now();
    const eventsCollection = collection(firestore, "events");
    const q = query(
      eventsCollection,
      where("date", ">", now),
      orderBy("date", "asc")
    );
    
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
