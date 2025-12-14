// src/pages/DashboardPage.js
import React, { useEffect, useState } from "react";
import { apiFetch } from "../api";

function DashboardPage() {
  const [habits, setHabits] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      setError("");
      const [habitList, statsData] = await Promise.all([
        apiFetch("/api/habits/"),
        apiFetch("/api/habits/stats/"),
      ]);
      setHabits(habitList);
      setStats(statsData);
    } catch (err) {
      setError(err.message || "Failed to load data");
    } finally {
      setLoading(false);
    }
  }

  function getStreakForHabit(name) {
    if (!stats || !stats.streaks) return { current: 0, longest: 0 };
    const s = stats.streaks.find(x => x.habit === name);
    if (!s) return { current: 0, longest: 0 };
    return { current: s.current_streak, longest: s.longest_streak };
  }

  async function handleComplete(habitId) {
    try {
      await apiFetch(`/api/habits/${habitId}/log/`, { method: "POST" });
      await loadData();
    } catch (err) {
      alert(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h2>Dashboard</h2>

      {error && <div className="error-text">{error}</div>}

      {stats && (
        <div className="stat-row">
          <div className="stat-pill">
            Total habits: <strong>{stats.total_habits}</strong>
          </div>
          <div className="stat-pill">
            Completed today: <strong>{stats.completed_today}</strong>
          </div>
        </div>
      )}

      <div className="card-grid">
        {habits.map(habit => {
          const streak = getStreakForHabit(habit.name);
          return (
            <div className="card" key={habit.id}>
              <div className="card-header">
                <div>
                  <div className="card-title">{habit.name}</div>
                  <div className="card-sub">
                    {habit.description || "No description"}
                  </div>
                  <div className="card-sub">
                    Frequency: {habit.frequency}
                  </div>
                </div>
                <div className="streak-badge">
                  🔥 {streak.current} / {streak.longest} days
                </div>
              </div>

              <div style={{ marginTop: 12, textAlign: "right" }}>
                <button
                  className="primary"
                  onClick={() => handleComplete(habit.id)}
                >
                  Mark today done
                </button>
              </div>
            </div>
          );
        })}

        {habits.length === 0 && (
          <p style={{ marginTop: 16, color: "#9ca3af" }}>
            No habits yet. Click “+ Add Habit” above to create one.
          </p>
        )}
      </div>
    </div>
  );
}

export default DashboardPage;
