import { Event } from "@/types/Event";

const mockEvents: Event[] = [
  {
    title: "O-Week Kickoff",
    description: "Join us for an exciting introduction to college life with activities, games, and networking opportunities.",
    location: "Main Quad",
    date: new Date("2025-08-01T10:00:00"),
    members: [],
    tags: ["O-Week", "Social"],
    reward: 250
  },
];

export const getUpcomingEvents = (): Event[] => {
  const now = new Date();
  return mockEvents
    .filter(event => event.date > now)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
};

export const getAllEvents = (): Event[] => {
  return mockEvents.sort((a, b) => a.date.getTime() - b.date.getTime());
};
