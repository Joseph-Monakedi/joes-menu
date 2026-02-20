import { useState } from "react";
import menuData from "../data/menu.json";
import type { SortOption } from "../types/menuTypes";

import MenuCard from "../components/MenuCard";
import SearchBar from "../components/SearchBar";
import SortSelect from "../components/SortSelect";
import CategoryFilter from "../components/CategoryFilter";
import ThemeToggle from "../components/ThemeToggle";

const MenuPage = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState<SortOption>("name-asc");
  const query = search.trim().toLocaleLowerCase();
  const categories = ["All", ...new Set(menuData.map((item) => item.category))];


  const filteredItems = [...menuData]
    .filter((item) =>
      activeCategory === "All" ? true : item.category === activeCategory,
    )
    .filter((item) =>
      query
        ? item.name.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
        : true,
    )
    .sort((currentItem, nextItem) => {
      switch (sort) {
        case "name-asc":
          return currentItem.name.localeCompare(nextItem.name);
        case "name-desc":
          return nextItem.name.localeCompare(currentItem.name);
        case "price-asc":
          return currentItem.price - nextItem.price;
        case "price-desc":
          return currentItem.price - nextItem.price;
        default:
          return 0;
      }
    });
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-10 max-w-6xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Joes Menu</h1>

          <ThemeToggle />
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <SearchBar value={search} onChange={setSearch} />
          <SortSelect value={sort} onChange={setSort} />
        </div>

        <div className="mb-6">
          <CategoryFilter
            categories={categories}
            active={activeCategory}
            onSelect={setActiveCategory}
          />
        </div>

        <p className="text-sm opacity-60 mb-4">
          {filteredItems.length} items found
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-center opacity-60 mt-10">
            No items match your filters.
          </p>
        )}
      </div>
    </div>
  );
};

export default MenuPage;
