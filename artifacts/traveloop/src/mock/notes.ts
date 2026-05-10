export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
}

export const MOCK_NOTES: Record<string, Note[]> = {
  "trip-1": [
    {
      id: "n1",
      title: "Tokyo Research",
      content: "TeamLab Planets requires advance booking — sold out 3 weeks ahead. Book via their official site. Bring socks (mandatory). Arrive 30 mins early for the water room.\n\nShinjuku Gyoen closes at 4:30 PM on weekdays. Entry is ¥500. Cherry blossom season is March-April, but October has autumn colors.\n\nIC card (Suica or Pasmo) is essential for seamless travel on trains and buses. Load ¥5000 at the airport.",
      tags: ["Research", "Tips"],
      createdAt: "2024-09-20",
      updatedAt: "2024-09-25",
      pinned: true,
    },
    {
      id: "n2",
      title: "Restaurant Wishlist",
      content: "1. Sukiyabashi Jiro (Honten) — requires reservation months in advance, Michelin 3-star\n2. Ichiran Ramen (Shibuya) — solo ramen booths, iconic\n3. Katz's Deli in Ginza — New York-style pastrami\n4. Tsuta Ramen — world's first Michelin-starred ramen shop\n5. Sushi Saito — very hard to book, need concierge help\n\nBudget: ¥3,000-¥8,000 per meal for mid-range, ¥15,000+ for fine dining",
      tags: ["Food", "Restaurants"],
      createdAt: "2024-09-22",
      updatedAt: "2024-10-01",
      pinned: false,
    },
    {
      id: "n3",
      title: "Day 1 Journal",
      content: "Landed at Narita. The city feels electric even from the express train. Checked into the Park Hyatt — the Lost in Translation vibes are real. Floor 42, overlooking the Tokyo skyline at dusk. The lights just go on forever.\n\nWalked Omoide Yokocho. Tiny smoky alley, yakitori sizzling, beer flowing. Talked to a local salaryman who recommended Shibuya Sky over Tokyo Skytree. Will try tomorrow.",
      tags: ["Journal", "Day 1"],
      createdAt: "2024-10-15",
      updatedAt: "2024-10-15",
      pinned: false,
    },
  ],
  "trip-2": [
    {
      id: "n4",
      title: "Seoul Prep",
      content: "T-money card for subway. Airport line costs ₩9,000 from Incheon Terminal 1.\n\nMust try: Bingsu (shaved ice dessert), Samgyeopsal BBQ, Tteokbokki from street vendors.\n\nNaver Maps works better than Google Maps in Korea. Download offline.",
      tags: ["Research", "Tips"],
      createdAt: "2024-10-15",
      updatedAt: "2024-10-20",
      pinned: false,
    },
  ],
  "trip-3": [
    {
      id: "n5",
      title: "Paris Memories",
      content: "Le Cinq was transcendent. Three hours, seven courses, and a cheese trolley that could fill a museum. The sommelier was a poet.\n\nMoment of the trip: watching the Eiffel Tower sparkle at midnight from the Trocadero, alone in the rain. Paris does something to you.",
      tags: ["Journal", "Memories"],
      createdAt: "2023-05-14",
      updatedAt: "2023-05-18",
      pinned: true,
    },
  ],
};
