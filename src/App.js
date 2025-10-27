import React, { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    Age: "",
    Gender: "",
    "Education Level": "",
    "Job Title": "",
    "Years of Experience": "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const response = await fetch("https://render-tes-k933.onrender.com/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      console.log("📩 Response:", data);

      if (!response.ok || data.error) {
        throw new Error(data.error || "Server error");
      }

      setResult(data["Predicted Salary"]);
    } catch (err) {
      console.error("❌ Prediction failed:", err);
      setError("Prediction failed: " + err.message);
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "60px auto",
        padding: "20px",
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        background: "rgba(255,255,255,0.8)",
        borderRadius: "12px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ color: "#007bff", marginBottom: "20px" }}>💼 Salary Prediction App</h2>

      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "12px" }}
      >
        <input
          type="number"
          name="Age"
          placeholder="Age"
          value={formData.Age}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="Gender"
          placeholder="Gender (Male/Female)"
          value={formData.Gender}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="Education Level"
          placeholder="Education Level (High School/Bachelor/Master/PhD)"
          value={formData["Education Level"]}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="Job Title"
          placeholder="Job Title (Data Scientist/Software Engineer/Manager/Analyst)"
          value={formData["Job Title"]}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="Years of Experience"
          placeholder="Years of Experience"
          value={formData["Years of Experience"]}
          onChange={handleChange}
          required
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "12px",
            background: loading ? "#ccc" : "#007bff",
            color: "white",
            fontSize: "16px",
            fontWeight: "600",
            border: "none",
            borderRadius: "8px",
            cursor: loading ? "not-allowed" : "pointer",
            transition: "0.3s",
          }}
        >
          {loading ? "Predicting..." : "Predict Salary"}
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "20px" }}>
          ⚠️ {error}
        </p>
      )}

      {result && (
        <h3 style={{ marginTop: "30px", color: "green" }}>
          🧠 Predicted Salary: <span>${result}</span>
        </h3>
      )}
    </div>
  );
}

export default App;
