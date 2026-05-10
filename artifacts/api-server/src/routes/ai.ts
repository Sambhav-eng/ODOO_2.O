import { Router } from "express";

const router = Router();

type Suggestion = {
  id: string;
  type: "activity" | "food" | "accommodation" | "transport" | "hidden_gem";
  title: string;
  description: string;
  estimatedCost: number;
  duration: string;
  tags: string[];
  aiScore: number;
};

type DestinationData = {
  overview: string;
  bestTime: string;
  currency: string;
  language: string;
  suggestions: Suggestion[];
  dailyBudgetEstimate: { budget: number; mid: number; luxury: number };
  warnings: string[];
};

const DESTINATION_DATA: Record<string, DestinationData> = {
  tokyo: {
    overview: "Tokyo is a futuristic megacity blending ancient traditions with cutting-edge technology. Best explored over 7-10 days.",
    bestTime: "March–May (cherry blossoms) or Oct–Nov (fall foliage)",
    currency: "JPY (¥)",
    language: "Japanese",
    dailyBudgetEstimate: { budget: 80, mid: 180, luxury: 450 },
    warnings: ["Book accommodation months in advance", "Cash is still king in many places", "IC card (Suica) is essential for transit"],
    suggestions: [
      { id: "t1", type: "activity", title: "TeamLab Planets Immersive Art", description: "Walk through digital art installations that react to your movement. A defining Tokyo experience unlike anything else on earth.", estimatedCost: 32, duration: "2-3 hours", tags: ["Art", "Technology", "Instagrammable"], aiScore: 98 },
      { id: "t2", type: "activity", title: "Shibuya Sky Observation Deck", description: "360-degree rooftop views of the city from 229m. Golden hour here is transcendent — book at least a week in advance.", estimatedCost: 22, duration: "1-2 hours", tags: ["Views", "Photography", "Iconic"], aiScore: 95 },
      { id: "t3", type: "food", title: "Tsukiji Outer Market breakfast", description: "The world's best sushi breakfast. Arrive by 7am for the freshest cuts. Daiwa Sushi and Sushi Dai are legendary.", estimatedCost: 40, duration: "1-2 hours", tags: ["Food", "Sushi", "Local Experience"], aiScore: 97 },
      { id: "t4", type: "hidden_gem", title: "Yanaka Ginza Shopping Street", description: "A preserved Showa-era shopping alley untouched by modernity. Locals shop here. Virtually no tourists. Get the menchi katsu.", estimatedCost: 15, duration: "2 hours", tags: ["Local", "Hidden Gem", "Culture"], aiScore: 91 },
      { id: "t5", type: "activity", title: "Meiji Shrine + Yoyogi Forest walk", description: "Start your morning with a 1km forested walk to one of Tokyo's most sacred Shinto shrines. Free entry, deeply calming.", estimatedCost: 0, duration: "1.5 hours", tags: ["Spiritual", "Nature", "Free"], aiScore: 93 },
      { id: "t6", type: "food", title: "Ramen at Ichiran Shibuya", description: "Solo booth ramen in the world's most famous chain. Order via ticket machine, customize every parameter. A hyper-Japanese ritual.", estimatedCost: 14, duration: "45 min", tags: ["Food", "Ramen", "Solo-friendly"], aiScore: 89 },
      { id: "t7", type: "accommodation", title: "Stay in a Capsule Hotel (once)", description: "Book a night at First Cabin or The Millennials. Futuristic, efficient, surprisingly comfortable — and a great story.", estimatedCost: 65, duration: "1 night", tags: ["Unique", "Budget-friendly", "Experience"], aiScore: 85 },
      { id: "t8", type: "transport", title: "Day trip to Hakone via Romancecar", description: "Book the Odakyu Romancecar for a scenic 90-min ride to Hakone. Mt. Fuji views, ryokan lunch, open-air museum.", estimatedCost: 55, duration: "Full day", tags: ["Day Trip", "Mt. Fuji", "Scenic"], aiScore: 94 },
    ],
  },
  paris: {
    overview: "Paris rewards those who venture beyond the Eiffel Tower. Budget at least 5 days to scratch the surface of this layered city.",
    bestTime: "April–June or September–October",
    currency: "EUR (€)",
    language: "French",
    dailyBudgetEstimate: { budget: 90, mid: 200, luxury: 600 },
    warnings: ["Book major museums weeks in advance", "Metro runs 24/7 on weekends", "Tipping is appreciated but not obligatory"],
    suggestions: [
      { id: "p1", type: "activity", title: "Musée d'Orsay (not the Louvre)", description: "Impressionism's greatest hits in a converted train station. Less crowded than the Louvre, more curated, more Paris.", estimatedCost: 16, duration: "3-4 hours", tags: ["Art", "Impressionism", "Culture"], aiScore: 97 },
      { id: "p2", type: "food", title: "Le Marais food walk", description: "The most photogenic neighborhood for food. Falafel at L'As du Fallafel, pastries at Du Pain et des Idées, espresso at Café de Flore.", estimatedCost: 25, duration: "2-3 hours", tags: ["Food", "Walking", "Local"], aiScore: 95 },
      { id: "p3", type: "hidden_gem", title: "Sainte-Chapelle stained glass", description: "15 minutes from Notre-Dame but visited by a fraction of tourists. The upper chapel's 15 floor-to-ceiling stained glass windows are otherworldly.", estimatedCost: 12, duration: "1 hour", tags: ["Hidden Gem", "Gothic", "Art"], aiScore: 96 },
      { id: "p4", type: "activity", title: "Sunrise at Sacré-Cœur steps", description: "Arrive at 6am. You'll have one of the world's best city views almost entirely to yourself. Free entry.", estimatedCost: 0, duration: "1 hour", tags: ["Free", "Sunrise", "Views"], aiScore: 92 },
      { id: "p5", type: "food", title: "Wine tasting at a cave à vins", description: "Book a guided dégustation at Lavinia or O Chateau. Learn to distinguish Burgundy from Bordeaux with a sommelier.", estimatedCost: 55, duration: "2 hours", tags: ["Wine", "Culture", "Guided"], aiScore: 90 },
    ],
  },
  seoul: {
    overview: "Seoul operates at hyperspeed — fashion, food, tech, and K-culture collide at every intersection. Ideal for 5-8 days.",
    bestTime: "April–June or September–November",
    currency: "KRW (₩)",
    language: "Korean",
    dailyBudgetEstimate: { budget: 60, mid: 130, luxury: 350 },
    warnings: ["T-Money card is essential", "Many restaurants are BYOB-friendly", "Gyeongbokgung is free on Sundays"],
    suggestions: [
      { id: "s1", type: "food", title: "Late-night Korean BBQ in Mapo-gu", description: "Skip Hongdae's tourist traps. Locals eat their KBBQ in Mapo after 10pm. Order the chadolbaegi with perilla leaves.", estimatedCost: 35, duration: "2 hours", tags: ["Food", "Local", "BBQ"], aiScore: 97 },
      { id: "s2", type: "activity", title: "Bukhansan National Park sunrise hike", description: "A 4am start for a sunrise summit above the city fog. Bring layers. The granite peaks at dawn are surreal.", estimatedCost: 5, duration: "5 hours", tags: ["Nature", "Hiking", "Sunrise"], aiScore: 94 },
      { id: "s3", type: "hidden_gem", title: "Ikseon-dong Hanok Village", description: "100-year-old hanok buildings now home to indie cafes, cocktail bars, and craft shops. The alleys glow at night.", estimatedCost: 20, duration: "3 hours", tags: ["Hidden Gem", "Architecture", "Nightlife"], aiScore: 93 },
      { id: "s4", type: "activity", title: "Lotte World Tower Sky Observatory", description: "118th floor views from Korea's tallest building. The glass-floored Sky Deck offers vertiginous drops. Book sunset.", estimatedCost: 27, duration: "1.5 hours", tags: ["Views", "Architecture", "Photography"], aiScore: 88 },
    ],
  },
};

function getDestinationData(destination: string): DestinationData | null {
  const normalized = destination.toLowerCase();
  for (const [key, data] of Object.entries(DESTINATION_DATA)) {
    if (normalized.includes(key)) return data;
  }
  return null;
}

function generateGenericSuggestions(destination: string): DestinationData {
  return {
    overview: `${destination} is a destination with rich cultural heritage and unique experiences awaiting discovery. Plan for at least 5 days.`,
    bestTime: "Spring or autumn for optimal weather",
    currency: "Local currency",
    language: "Local language",
    dailyBudgetEstimate: { budget: 75, mid: 150, luxury: 400 },
    warnings: [
      "Book accommodation well in advance",
      "Research local customs before arrival",
      "Always carry some local cash",
    ],
    suggestions: [
      { id: "g1", type: "activity", title: `Explore ${destination}'s Old Town`, description: "The historical heart of any city holds its truest character. Walk slowly, duck into unmarked doorways, talk to locals.", estimatedCost: 0, duration: "3-4 hours", tags: ["Culture", "History", "Walking"], aiScore: 90 },
      { id: "g2", type: "food", title: "Local market food tour", description: "The central market is always where locals eat breakfast and lunch. Follow the queues, not the menus.", estimatedCost: 20, duration: "2 hours", tags: ["Food", "Local", "Market"], aiScore: 88 },
      { id: "g3", type: "hidden_gem", title: "Ask a local for their neighborhood", description: "Skip the tourist zone by one metro stop in any direction. You'll discover a completely different city.", estimatedCost: 10, duration: "Half day", tags: ["Hidden Gem", "Local", "Exploration"], aiScore: 85 },
      { id: "g4", type: "activity", title: "Sunset at the highest accessible point", description: "Every city has a rooftop, hill, or tower that locals use for sunset. Research it before you go — it will be your best photo.", estimatedCost: 15, duration: "2 hours", tags: ["Sunset", "Views", "Photography"], aiScore: 87 },
    ],
  };
}

router.post("/suggest", (req, res) => {
  const { destination, budget, days } = req.body as { destination?: string; budget?: number; days?: number };

  if (!destination || typeof destination !== "string") {
    res.status(400).json({ error: "destination is required" });
    return;
  }

  const data = getDestinationData(destination) ?? generateGenericSuggestions(destination);

  const budgetTier =
    budget && days
      ? budget / days < 100 ? "budget" : budget / days < 250 ? "mid" : "luxury"
      : "mid";

  res.json({
    destination,
    overview: data.overview,
    bestTime: data.bestTime,
    currency: data.currency,
    language: data.language,
    dailyBudgetEstimate: data.dailyBudgetEstimate,
    recommendedTier: budgetTier,
    warnings: data.warnings,
    suggestions: data.suggestions.sort((a, b) => b.aiScore - a.aiScore),
    generatedAt: new Date().toISOString(),
  });
});

export default router;
