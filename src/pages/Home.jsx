import { useState } from "react";
import recipesData from "../data/recipes.json";
import SearchBar from "../components/SearchBar";
import RecipeList from "../components/RecipeList";
import CategoryFilter from "../components/CategoryFilter";

export default function Home() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState("All");

  const filteredRecipes = recipesData.filter((r) => {
    const matchesQuery = r.title.toLowerCase().includes(query.toLowerCase());
    const matchesCategory =
      selected === "All" || r.category.toLowerCase() === selected.toLowerCase();
    return matchesQuery && matchesCategory;
  });

  return (
    <div>
      <SearchBar query={query} setQuery={setQuery} />
      <CategoryFilter selected={selected} setSelected={setSelected} />
      <RecipeList recipes={filteredRecipes} />
    </div>
  );
}
