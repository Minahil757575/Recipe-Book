import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function RecipeCard({ recipe }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        overflow: "hidden",
        padding: "1rem",
      }}
    >
      <img
        src={recipe.image}
        alt={recipe.title}
        style={{ width: "100%", height: "200px", objectFit: "cover", borderRadius: "8px" }}
      />
      <h3 style={{ margin: "1rem 0 0.5rem", fontSize: "1.2rem" }}>{recipe.title}</h3>
      <p style={{ color: "#666" }}>{recipe.category}</p>
      <Link
        to={`/recipe/${recipe.id}`}
        style={{
          display: "inline-block",
          marginTop: "0.8rem",
          padding: "0.5rem 1rem",
          background: "#ff7a00",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        View Details
      </Link>
    </motion.div>
  );
}
