export interface Expense {
  id: string;
  category: string;
  description: string;
  amount: number;
  date: string;
}

export interface BudgetData {
  total: number;
  spent: number;
  categories: { name: string; budget: number; spent: number; color: string }[];
  expenses: Expense[];
  timeline: { date: string; amount: number }[];
}

export const MOCK_BUDGETS: Record<string, BudgetData> = {
  "trip-1": {
    total: 4500,
    spent: 1200,
    categories: [
      { name: "Accommodation", budget: 1800, spent: 700, color: "#8B5CF6" },
      { name: "Food & Dining", budget: 900, spent: 280, color: "#EC4899" },
      { name: "Transport", budget: 600, spent: 120, color: "#3B82F6" },
      { name: "Activities", budget: 700, spent: 85, color: "#10B981" },
      { name: "Shopping", budget: 500, spent: 15, color: "#F59E0B" },
    ],
    expenses: [
      { id: "e1", category: "Accommodation", description: "Park Hyatt Tokyo — night 1", amount: 350, date: "2024-10-15" },
      { id: "e2", category: "Transport", description: "Narita Express", amount: 30, date: "2024-10-15" },
      { id: "e3", category: "Food & Dining", description: "Omoide Yokocho dinner", amount: 40, date: "2024-10-15" },
      { id: "e4", category: "Activities", description: "TeamLab Planets tickets", amount: 64, date: "2024-10-16" },
      { id: "e5", category: "Shopping", description: "Harajuku fashion", amount: 15, date: "2024-10-16" },
      { id: "e6", category: "Food & Dining", description: "Tsukiji sushi breakfast", amount: 30, date: "2024-10-17" },
      { id: "e7", category: "Accommodation", description: "Park Hyatt Tokyo — night 2", amount: 350, date: "2024-10-16" },
    ],
    timeline: [
      { date: "Oct 15", amount: 420 },
      { date: "Oct 16", amount: 479 },
      { date: "Oct 17", amount: 180 },
      { date: "Oct 18", amount: 0 },
      { date: "Oct 19", amount: 0 },
    ],
  },
  "trip-2": {
    total: 3000,
    spent: 0,
    categories: [
      { name: "Accommodation", budget: 1200, spent: 0, color: "#8B5CF6" },
      { name: "Food & Dining", budget: 700, spent: 0, color: "#EC4899" },
      { name: "Transport", budget: 400, spent: 0, color: "#3B82F6" },
      { name: "Activities", budget: 500, spent: 0, color: "#10B981" },
      { name: "Shopping", budget: 200, spent: 0, color: "#F59E0B" },
    ],
    expenses: [],
    timeline: [],
  },
  "trip-3": {
    total: 3500,
    spent: 3450,
    categories: [
      { name: "Accommodation", budget: 1500, spent: 1800, color: "#8B5CF6" },
      { name: "Food & Dining", budget: 800, spent: 750, color: "#EC4899" },
      { name: "Transport", budget: 400, spent: 350, color: "#3B82F6" },
      { name: "Activities", budget: 500, spent: 400, color: "#10B981" },
      { name: "Shopping", budget: 300, spent: 150, color: "#F59E0B" },
    ],
    expenses: [
      { id: "pe1", category: "Accommodation", description: "Hotel Le Meurice (8 nights)", amount: 1800, date: "2023-05-10" },
      { id: "pe2", category: "Food & Dining", description: "Le Cinq dinner", amount: 250, date: "2023-05-10" },
      { id: "pe3", category: "Transport", description: "CDG Express + Eurostar", amount: 120, date: "2023-05-10" },
      { id: "pe4", category: "Activities", description: "Louvre Museum tickets", amount: 22, date: "2023-05-11" },
    ],
    timeline: [
      { date: "May 10", amount: 2050 },
      { date: "May 11", amount: 500 },
      { date: "May 12", amount: 300 },
      { date: "May 13", amount: 400 },
      { date: "May 14", amount: 200 },
    ],
  },
};
