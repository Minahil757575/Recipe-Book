import { useState } from "react";

export default function Feedback() {
  const [feedback, setFeedback] = useState(
    JSON.parse(localStorage.getItem("feedbacks")) || []
  );
  const [form, setForm] = useState({ name: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFeedback = { ...form, date: new Date().toLocaleString() };
    const updated = [...feedback, newFeedback];
    setFeedback(updated);
    localStorage.setItem("feedbacks", JSON.stringify(updated));
    setForm({ name: "", message: "" });
  };

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto" }}>
      <h2>💬 Feedback</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          style={inputStyle}
        />
        <textarea
          name="message"
          placeholder="Your Feedback"
          value={form.message}
          onChange={handleChange}
          rows="4"
          required
          style={inputStyle}
        ></textarea>
        <button type="submit" style={btnStyle}>Submit Feedback</button>
      </form>

      <h3>All Feedback</h3>
      {feedback.length === 0 ? (
        <p>No feedback yet.</p>
      ) : (
        feedback.map((f, i) => (
          <div key={i} style={{ marginBottom: "1rem", borderBottom: "1px solid #ddd", paddingBottom: "0.5rem" }}>
            <p><strong>{f.name}</strong> ({f.date})</p>
            <p>{f.message}</p>
          </div>
        ))
      )}
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const btnStyle = {
  padding: "12px",
  background: "#ff7a00",
  color: "white",
  fontWeight: "bold",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};
