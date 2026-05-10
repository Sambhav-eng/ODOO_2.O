import type { Trip } from "@/hooks/useTrips";

export const MOCK_TRIPS: Trip[] = [
  {
    id: "trip-1",
    title: "Neon Nights in Tokyo",
    destination: "Tokyo, Japan",
    coverGradient: "linear-gradient(135deg, #8B5CF6, #EC4899)",
    startDate: "2024-10-15",
    endDate: "2024-10-25",
    status: "Upcoming",
    budget: 4500,
    spent: 1200,
    coverColor: "#8B5CF6"
  },
  {
    id: "trip-2",
    title: "Cyberpunk Seoul",
    destination: "Seoul, South Korea",
    coverGradient: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
    startDate: "2024-11-05",
    endDate: "2024-11-12",
    status: "Draft",
    budget: 3000,
    spent: 0,
    coverColor: "#3B82F6"
  },
  {
    id: "trip-3",
    title: "Parisian Elegance",
    destination: "Paris, France",
    coverGradient: "linear-gradient(135deg, #EC4899, #F43F5E)",
    startDate: "2023-05-10",
    endDate: "2023-05-18",
    status: "Past",
    budget: 3500,
    spent: 3450,
    coverColor: "#EC4899"
  }
];
