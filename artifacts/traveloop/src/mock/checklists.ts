export interface ChecklistItem {
  id: string;
  label: string;
  packed: boolean;
}

export interface ChecklistCategory {
  id: string;
  name: string;
  icon: string;
  items: ChecklistItem[];
}

export const DEFAULT_CHECKLIST: ChecklistCategory[] = [
  {
    id: "cat-docs",
    name: "Documents",
    icon: "FileText",
    items: [
      { id: "d1", label: "Passport (valid 6+ months)", packed: false },
      { id: "d2", label: "Visa / entry permit", packed: false },
      { id: "d3", label: "Travel insurance policy", packed: false },
      { id: "d4", label: "Flight booking confirmation", packed: false },
      { id: "d5", label: "Hotel booking confirmations", packed: false },
      { id: "d6", label: "International driving permit", packed: false },
    ],
  },
  {
    id: "cat-clothing",
    name: "Clothing",
    icon: "Shirt",
    items: [
      { id: "c1", label: "Underwear (7 pairs)", packed: false },
      { id: "c2", label: "Socks (7 pairs)", packed: false },
      { id: "c3", label: "T-shirts (5)", packed: false },
      { id: "c4", label: "Pants / jeans (2)", packed: false },
      { id: "c5", label: "Lightweight jacket", packed: false },
      { id: "c6", label: "Comfortable walking shoes", packed: false },
      { id: "c7", label: "Sandals / flip-flops", packed: false },
      { id: "c8", label: "Formal outfit (1)", packed: false },
    ],
  },
  {
    id: "cat-electronics",
    name: "Electronics",
    icon: "Smartphone",
    items: [
      { id: "e1", label: "Phone + charger", packed: false },
      { id: "e2", label: "Power adapter (universal)", packed: false },
      { id: "e3", label: "Portable battery pack", packed: false },
      { id: "e4", label: "Laptop + charger", packed: false },
      { id: "e5", label: "Earbuds / headphones", packed: false },
      { id: "e6", label: "Camera + memory cards", packed: false },
    ],
  },
  {
    id: "cat-toiletries",
    name: "Toiletries",
    icon: "Droplet",
    items: [
      { id: "t1", label: "Toothbrush & toothpaste", packed: false },
      { id: "t2", label: "Shampoo & conditioner", packed: false },
      { id: "t3", label: "Deodorant", packed: false },
      { id: "t4", label: "Sunscreen SPF 50+", packed: false },
      { id: "t5", label: "Medications (prescription)", packed: false },
      { id: "t6", label: "First aid kit", packed: false },
      { id: "t7", label: "Insect repellent", packed: false },
    ],
  },
  {
    id: "cat-misc",
    name: "Miscellaneous",
    icon: "Package",
    items: [
      { id: "m1", label: "Travel pillow", packed: false },
      { id: "m2", label: "Reusable water bottle", packed: false },
      { id: "m3", label: "Travel lock", packed: false },
      { id: "m4", label: "Day backpack", packed: false },
      { id: "m5", label: "Snacks for the flight", packed: false },
      { id: "m6", label: "Guidebook / offline maps", packed: false },
    ],
  },
];
