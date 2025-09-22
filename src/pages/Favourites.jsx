import { useFavourites } from "../context/FavouritesContext";
import RecipeList from "../components/RecipeList";

export default function Favourites() {
  const { favourites, removeFromFavourites } = useFavourites();

  if (favourites.length === 0) {
    return <p style={{ textAlign: "center", marginTop: "2rem" }}>No favourites yet.</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>My Favourite Recipes</h2>
      <RecipeList
        recipes={favourites.map((recipe) => ({
          ...recipe,
          removeButton: (
            <button
              onClick={() => removeFromFavourites(recipe.id)}
              style={{
                marginTop: "0.5rem",
                padding: "6px 12px",
                background: "red",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              ❌ Remove
            </button>
          ),
        }))}
      />
    </div>
  );
}
