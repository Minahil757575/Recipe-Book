import { useState, useEffect } from "react";

export default function MealSlot({ day, type, recipes, mealPlan, setMealPlan }) {
  const [selected, setSelected] = useState(mealPlan[day]?.[type] || "");

  useEffect(() => {
    // update meal plan whenever selection changes
    setMealPlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [type]: selected,
      },
    }));
  }, [selected]);

  return (
    <div style={{ marginBottom: "1rem" }}>
      <label style={{ fontWeight: "bold" }}>{type}: </label>
      <select
        value={selected}
        onChange={(e) => setSelected(e.target.value)}
        style={{
          padding: "0.5rem",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginLeft: "0.5rem",
        }}
      >
        <option value="">-- Select Recipe --</option>
        {recipes.map((r) => (
          <option key={r.id} value={r.title}>
            {r.title}
          </option>
        ))}
      </select>
    </div>
  );
}
