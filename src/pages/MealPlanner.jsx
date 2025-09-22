import { useState, useEffect } from "react";
import MealSlot from "../components/MealSlot";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const slots = ["Breakfast", "Lunch", "Dinner"];

export default function MealPlanner({ recipes }) {
  const [mealPlan, setMealPlan] = useState({});

  // Load saved plan
  useEffect(() => {
    const stored = localStorage.getItem("mealPlan");
    if (stored) setMealPlan(JSON.parse(stored));
  }, []);

  // Save whenever updated
  useEffect(() => {
    localStorage.setItem("mealPlan", JSON.stringify(mealPlan));
  }, [mealPlan]);

  return (
    <div style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>Weekly Meal Planner</h2>
      {days.map((day) => (
        <div
          key={day}
          style={{
            border: "1px solid #ddd",
            borderRadius: "8px",
            padding: "1rem",
            marginBottom: "1rem",
            backgroundColor: "#f9f9f9",
          }}
        >
          <h3 style={{ marginBottom: "1rem" }}>{day}</h3>
          {slots.map((slot) => (
            <MealSlot
              key={slot}
              day={day}
              type={slot}
              recipes={recipes}
              mealPlan={mealPlan}
              setMealPlan={setMealPlan}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
