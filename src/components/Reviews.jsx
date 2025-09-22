import { useState, useEffect } from "react";

export default function Reviews({ recipeId }) {
  const [reviews, setReviews] = useState(
    JSON.parse(localStorage.getItem(`reviews-${recipeId}`)) || []
  );
  const [newReview, setNewReview] = useState({ rating: 0, text: "" });

  useEffect(() => {
    localStorage.setItem(`reviews-${recipeId}`, JSON.stringify(reviews));
  }, [reviews, recipeId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newReview.rating === 0 || !newReview.text.trim()) {
      alert("Please add a rating and review text");
      return;
    }
    setReviews([...reviews, newReview]);
    setNewReview({ rating: 0, text: "" });
  };

  return (
    <div style={{ marginTop: "2rem" }}>
      <h3>⭐ Reviews</h3>

      {/* Review Form */}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1rem" }}>
        <select
          value={newReview.rating}
          onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
          style={inputStyle}
        >
          <option value="0">Select Rating</option>
          <option value="1">⭐ 1</option>
          <option value="2">⭐ 2</option>
          <option value="3">⭐ 3</option>
          <option value="4">⭐ 4</option>
          <option value="5">⭐ 5</option>
        </select>
        <textarea
          placeholder="Write your review..."
          value={newReview.text}
          onChange={(e) => setNewReview({ ...newReview, text: e.target.value })}
          rows="3"
          style={inputStyle}
        />
        <button type="submit" style={btnStyle}>Submit Review</button>
      </form>

      {/* Reviews List */}
      {reviews.length === 0 ? (
        <p>No reviews yet.</p>
      ) : (
        reviews.map((r, index) => (
          <div key={index} style={{ marginBottom: "1rem", borderBottom: "1px solid #ddd", paddingBottom: "0.5rem" }}>
            <p>⭐ {r.rating}</p>
            <p>{r.text}</p>
          </div>
        ))
      )}
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const btnStyle = {
  padding: "10px",
  background: "#ff7a00",
  color: "white",
  fontWeight: "bold",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};
