// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import RecipeDetail from "./pages/RecipeDetail";
import Favourites from "./pages/Favourites";
import AddRecipe from "./pages/AddRecipe";
import Feedback from "./pages/Feedback";
import MealPlanner from "./pages/MealPlanner";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/recipe/:id" element={<RecipeDetail />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/add-recipe" element={<AddRecipe />} />
          <Route path="/feedback" element={<Feedback />} />

        </Routes>
      </main>
      <Footer />
    </div>
  );
}
