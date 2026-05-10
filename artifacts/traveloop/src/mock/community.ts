export interface CommunityPost {
  id: string;
  author: { name: string; avatar: string; handle: string };
  destination: string;
  title: string;
  description: string;
  coverGradient: string;
  days: number;
  budget: number;
  likes: number;
  comments: number;
  tags: string[];
  createdAt: string;
}

export const MOCK_COMMUNITY: CommunityPost[] = [
  {
    id: "post-1",
    author: { name: "Yuki Tanaka", avatar: "YT", handle: "@yukitravels" },
    destination: "Kyoto, Japan",
    title: "7 Days in Ancient Kyoto",
    description: "Complete temples, ryokan stays, matcha ceremonies, and hidden bamboo groves. A spiritual reset in Japan's most beautiful city.",
    coverGradient: "linear-gradient(135deg, #EC4899, #8B5CF6)",
    days: 7,
    budget: 2800,
    likes: 412,
    comments: 48,
    tags: ["Culture", "Food", "Temples", "Japan"],
    createdAt: "2024-09-15",
  },
  {
    id: "post-2",
    author: { name: "Marco Rossi", avatar: "MR", handle: "@marcoexplores" },
    destination: "Amalfi Coast, Italy",
    title: "Positano to Ravello: 5 Days on the Coast",
    description: "Clifftop villages, turquoise waters, limoncello, and pasta that changed my life. The most beautiful coastline in the world.",
    coverGradient: "linear-gradient(135deg, #3B82F6, #10B981)",
    days: 5,
    budget: 3200,
    likes: 876,
    comments: 92,
    tags: ["Beach", "Food", "Luxury", "Italy"],
    createdAt: "2024-08-22",
  },
  {
    id: "post-3",
    author: { name: "Priya Sharma", avatar: "PS", handle: "@priyaroams" },
    destination: "Rajasthan, India",
    title: "Royal Rajasthan: Palaces & Deserts",
    description: "A 10-day odyssey through Jaipur, Jodhpur, and Jaisalmer. Camel safaris, palace hotels, and the most vivid colors on earth.",
    coverGradient: "linear-gradient(135deg, #F59E0B, #EC4899)",
    days: 10,
    budget: 1800,
    likes: 654,
    comments: 71,
    tags: ["Culture", "Adventure", "Desert", "India"],
    createdAt: "2024-07-10",
  },
  {
    id: "post-4",
    author: { name: "Alex Chen", avatar: "AC", handle: "@alexwanders" },
    destination: "Patagonia, Argentina",
    title: "End of the World: Patagonia Trek",
    description: "12 days hiking Torres del Paine, crossing glaciers, and camping under the southern lights. For the hardcore adventurer.",
    coverGradient: "linear-gradient(135deg, #06B6D4, #3B82F6)",
    days: 12,
    budget: 4100,
    likes: 1203,
    comments: 134,
    tags: ["Adventure", "Hiking", "Nature", "Camping"],
    createdAt: "2024-06-05",
  },
  {
    id: "post-5",
    author: { name: "Sia Larsson", avatar: "SL", handle: "@siaexplores" },
    destination: "Santorini, Greece",
    title: "Santorini Sunsets & Sailing",
    description: "6 days of whitewashed villages, caldera views, volcanic beaches, and sailing the Aegean Sea at golden hour.",
    coverGradient: "linear-gradient(135deg, #8B5CF6, #3B82F6)",
    days: 6,
    budget: 3600,
    likes: 992,
    comments: 88,
    tags: ["Beach", "Sailing", "Romance", "Greece"],
    createdAt: "2024-05-18",
  },
  {
    id: "post-6",
    author: { name: "James Park", avatar: "JP", handle: "@jamesontheroad" },
    destination: "Iceland",
    title: "Iceland: Ring Road in 8 Days",
    description: "Waterfalls, geysers, black sand beaches, Northern Lights, and hot springs. Iceland in one epic self-drive loop.",
    coverGradient: "linear-gradient(135deg, #10B981, #06B6D4)",
    days: 8,
    budget: 3900,
    likes: 1567,
    comments: 210,
    tags: ["Nature", "Adventure", "Northern Lights", "Road Trip"],
    createdAt: "2024-04-02",
  },
];

export const TRENDING_DESTINATIONS = [
  { name: "Bali, Indonesia", posts: 2341, gradient: "linear-gradient(135deg, #10B981, #F59E0B)" },
  { name: "Tokyo, Japan", posts: 1987, gradient: "linear-gradient(135deg, #8B5CF6, #EC4899)" },
  { name: "New York, USA", posts: 1654, gradient: "linear-gradient(135deg, #3B82F6, #8B5CF6)" },
  { name: "Paris, France", posts: 1432, gradient: "linear-gradient(135deg, #EC4899, #F43F5E)" },
];
