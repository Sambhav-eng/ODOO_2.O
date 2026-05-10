export const MOCK_ITINERARIES: Record<string, { days: Day[] }> = {
  "trip-1": {
    days: [
      {
        id: "day-1-1",
        date: "2024-10-15",
        label: "Day 1 — Arrival & Shinjuku",
        activities: [
          { id: "act-1", title: "Arrive at Narita Airport", time: "14:00", duration: 60, type: "Transport", location: "Narita, Tokyo", cost: 0, notes: "Take the Narita Express to Shinjuku" },
          { id: "act-2", title: "Check-in at Park Hyatt", time: "16:00", duration: 60, type: "Accommodation", location: "Shinjuku, Tokyo", cost: 350, notes: "Floor 40+ for city views" },
          { id: "act-3", title: "Shinjuku Gyoen Garden Walk", time: "17:30", duration: 90, type: "Sightseeing", location: "Shinjuku", cost: 5, notes: "Golden hour photography" },
          { id: "act-4", title: "Dinner at Omoide Yokocho", time: "20:00", duration: 120, type: "Food", location: "Shinjuku", cost: 40, notes: "Try yakitori and ramen" },
        ],
      },
      {
        id: "day-1-2",
        date: "2024-10-16",
        label: "Day 2 — Harajuku & Shibuya",
        activities: [
          { id: "act-5", title: "Meiji Shrine Visit", time: "09:00", duration: 60, type: "Sightseeing", location: "Harajuku", cost: 0, notes: "Morning rituals and forested path" },
          { id: "act-6", title: "Takeshita Street Shopping", time: "10:30", duration: 90, type: "Shopping", location: "Harajuku", cost: 80, notes: "Harajuku fashion and crepes" },
          { id: "act-7", title: "TeamLab Planets Tokyo", time: "14:00", duration: 120, type: "Activity", location: "Toyosu", cost: 32, notes: "Book tickets in advance" },
          { id: "act-8", title: "Shibuya Crossing & Sky", time: "19:00", duration: 90, type: "Sightseeing", location: "Shibuya", cost: 15, notes: "Iconic scramble crossing at night" },
        ],
      },
      {
        id: "day-1-3",
        date: "2024-10-17",
        label: "Day 3 — Asakusa & Akihabara",
        activities: [
          { id: "act-9", title: "Senso-ji Temple", time: "08:00", duration: 90, type: "Sightseeing", location: "Asakusa", cost: 0, notes: "Arrive early to avoid crowds" },
          { id: "act-10", title: "Nakamise Shopping Street", time: "09:30", duration: 60, type: "Shopping", location: "Asakusa", cost: 50, notes: "Traditional souvenirs and snacks" },
          { id: "act-11", title: "Akihabara Electronics Tour", time: "13:00", duration: 180, type: "Activity", location: "Akihabara", cost: 200, notes: "Yodobashi Camera, anime shops" },
          { id: "act-12", title: "Rooftop Bar at The Gate Hotel", time: "20:00", duration: 120, type: "Food", location: "Asakusa", cost: 60, notes: "Panoramic view of Senso-ji" },
        ],
      },
    ],
  },
  "trip-2": {
    days: [
      {
        id: "day-2-1",
        date: "2024-11-05",
        label: "Day 1 — Seoul Arrival",
        activities: [
          { id: "act-s1", title: "Incheon Airport Arrival", time: "10:00", duration: 60, type: "Transport", location: "Incheon", cost: 0, notes: "" },
          { id: "act-s2", title: "AREX Train to Hongik University", time: "11:30", duration: 60, type: "Transport", location: "Seoul", cost: 12, notes: "" },
          { id: "act-s3", title: "Hongdae Street Food Lunch", time: "13:00", duration: 90, type: "Food", location: "Hongdae", cost: 25, notes: "Tteokbokki and Korean BBQ" },
          { id: "act-s4", title: "Gyeongbokgung Palace", time: "15:00", duration: 120, type: "Sightseeing", location: "Jongno-gu", cost: 5, notes: "Rent hanbok for photos" },
        ],
      },
    ],
  },
  "trip-3": {
    days: [
      {
        id: "day-3-1",
        date: "2023-05-10",
        label: "Day 1 — Paris Arrives",
        activities: [
          { id: "act-p1", title: "CDG Airport Arrival", time: "08:00", duration: 60, type: "Transport", location: "CDG Airport", cost: 0, notes: "" },
          { id: "act-p2", title: "Check-in at Hotel Le Meurice", time: "14:00", duration: 60, type: "Accommodation", location: "Tuileries, Paris", cost: 600, notes: "" },
          { id: "act-p3", title: "Tuileries Garden Walk", time: "15:30", duration: 60, type: "Sightseeing", location: "Paris 1st", cost: 0, notes: "" },
          { id: "act-p4", title: "Dinner at Le Cinq", time: "20:00", duration: 150, type: "Food", location: "George V", cost: 250, notes: "Michelin 3-star restaurant" },
        ],
      },
    ],
  },
};

export interface Activity {
  id: string;
  title: string;
  time: string;
  duration: number;
  type: string;
  location: string;
  cost: number;
  notes: string;
}

export interface Day {
  id: string;
  date: string;
  label: string;
  activities: Activity[];
}

export const AI_SUGGESTIONS = [
  { id: "s1", title: "Tsukiji Outer Market", type: "Food", reason: "Top-rated for fresh sushi breakfast tours", cost: 30 },
  { id: "s2", title: "Yanaka Ginza", type: "Sightseeing", reason: "Old Tokyo neighborhood, less touristy", cost: 0 },
  { id: "s3", title: "Robot Restaurant Show", type: "Activity", reason: "Iconic Tokyo experience for first-timers", cost: 80 },
  { id: "s4", title: "Roppongi Hills Art Museum", type: "Activity", reason: "World-class contemporary art", cost: 18 },
  { id: "s5", title: "Onsen at Odaiba", type: "Activity", reason: "Authentic hot spring with city views", cost: 35 },
];
