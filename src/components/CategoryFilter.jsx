export default function CategoryFilter({ selected, setSelected }) {
  const categories = ["All", "Breakfast", "Lunch", "Dinner"];

  return (
    <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setSelected(cat)}
          style={{
            padding: "8px 16px",
            borderRadius: "6px",
            border: selected === cat ? "2px solid #F97316" : "1px solid #ccc",
            background: selected === cat ? "#F97316" : "#fff",
            color: selected === cat ? "#fff" : "#333",
            cursor: "pointer",
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
