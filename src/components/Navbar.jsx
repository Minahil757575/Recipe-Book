import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "1rem 2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h1 style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#F97316" }}>
        Recipe Book
      </h1>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <Link to="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>
        <Link to="/favourites" style={{ color: "white", textDecoration: "none" }}>
          Favourites
        </Link>
         <Link to="/add-recipe" style={{ color: "white", textDecoration: "none" }}>
          Add Recipe
        </Link>
         <Link to="/feedback" style={{ color: "white", textDecoration: "none" }}>
          Feedback
        </Link>
        <Link to="/meal-planner" style={{ marginLeft: "1rem" }}>Meal Planner</Link>

      </div>
    </nav>
  );
}
