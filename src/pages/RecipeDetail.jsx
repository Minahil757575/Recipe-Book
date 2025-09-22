import { useParams, Link } from "react-router-dom";
import recipes from "../data/recipes.json";
import { useFavourites } from "../context/FavouritesContext";
import { useState } from "react";
import Reviews from "../components/Reviews";

export default function RecipeDetail() {
  const { id } = useParams();
  const recipe = recipes.find((r) => r.id === parseInt(id));
  const { favourites, addToFavourites, removeFromFavourites } = useFavourites();
  const [isPressed, setIsPressed] = useState(
    favourites.some((fav) => fav.id === recipe?.id)
  );

  if (!recipe) {
    return (
      <p style={{ textAlign: "center", marginTop: "3rem", color: "red" }}>
        Recipe not found.
      </p>
    );
  }

  const handleFavourite = () => {
    if (isPressed) {
      removeFromFavourites(recipe.id);
    } else {
      addToFavourites(recipe);
    }
    setIsPressed(!isPressed);
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "3rem auto",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "2rem",
        alignItems: "flex-start",
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.1)",
        overflow: "hidden",
      }}
    >
      {/* Left Side: Image */}
      <div>
        <img
          src={recipe.image}
          alt={recipe.title}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            borderRadius: "12px 0 0 12px",
          }}
        />
      </div>

      {/* Right Side: Content */}
      <div style={{ padding: "2rem" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem", color: "#333" }}>
          {recipe.title}
        </h1>
        <p style={{ color: "#999", fontSize: "1rem", marginBottom: "1.5rem" }}>
          Category: <strong>{recipe.category}</strong>
        </p>
        <p style={{ lineHeight: "1.7", color: "#444", marginBottom: "2rem" }}>
          {recipe.description}
        </p>

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
          }}
        >
          {/* Favourite Button */}
          <button
            onClick={handleFavourite}
            style={{
              flex: "1",
              minWidth: "160px",
              padding: "14px 20px",
              background: isPressed ? "#d9534f" : "#ff7a00",
              color: "white",
              fontWeight: "bold",
              fontSize: "1rem",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              textAlign: "center",
              boxShadow: isPressed
                ? "inset 0 3px 6px rgba(0,0,0,0.3)"
                : "0 4px 12px rgba(0,0,0,0.2)",
              transform: isPressed ? "translateY(2px)" : "translateY(0)",
              transition: "all 0.25s ease",
            }}
          >
            {isPressed ? "❤️ Added to Favourites" : "🤍 Add to Favourites"}
          </button>
          
          {/* Back Button */}
          <Link
            to="/"
            style={{
              flex: "1",
              minWidth: "160px",
              padding: "14px 20px",
              background: "#333",
              color: "white",
              fontWeight: "bold",
              fontSize: "1rem",
              border: "none",
              borderRadius: "8px",
              textDecoration: "none",
              textAlign: "center",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              transition: "background 0.25s ease",
            }}
            onMouseOver={(e) => (e.target.style.background = "#000")}
            onMouseOut={(e) => (e.target.style.background = "#333")}
          >
            ← Back to Home
          </Link>
        </div>
      {/* ⭐ Reviews Section */}
        <Reviews recipeId={recipe.id} />
    </div>

    </div>
  );
}
