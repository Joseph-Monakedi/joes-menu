export interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
}

export type SortOption = "name-asc" | "name-desc" | "price-asc" | "price-desc";
