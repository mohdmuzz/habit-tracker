// src/pages/AddHabitPage.js
import React, { useState } from "react";
import { apiFetch } from "../api";
import { useNavigate } from "react-router-dom";

function AddHabitPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [frequency, setFrequency] = useState("DAILY");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiFetch("/api/habits/", {
        method: "POST",
        body: { name, description, frequency },
      });
      navigate("/");
    } catch (err) {
      setError(err.message || "Failed to create habit");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="page">
      <div className="form-card">
        <h2>Add Habit</h2>
        <p>Create a new habit to track.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              rows={3}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Frequency</label>
            <select
              value={frequency}
              onChange={e => setFrequency(e.target.value)}
            >
              <option value="DAILY">Daily</option>
              <option value="WEEKLY">Weekly</option>
              <option value="MONTHLY">Monthly</option>
            </select>
          </div>

          {error && <div className="error-text">{error}</div>}

          <button type="submit" disabled={loading}>
            {loading ? "Saving..." : "Save Habit"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddHabitPage;
