// src/App.js
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import AddHabitPage from "./pages/AddHabitPage";
import "./index.css";

function isLoggedIn() {
  return !!localStorage.getItem("access");
}

function PrivateRoute({ children }) {
  if (!isLoggedIn()) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function Navbar() {
  if (!isLoggedIn()) return null;

  function handleLogout() {
    localStorage.removeItem("access");
    window.location.href = "/login";
  }

  return (
    <div className="navbar">
      <div className="nav-title">YOLO HABIT TRACKER</div>
      <div className="nav-actions">
        <Link to="/">Dashboard</Link>
        <Link to="/add" className="primary">
          + Add Habit
        </Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-shell">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/add"
            element={
              <PrivateRoute>
                <AddHabitPage />
              </PrivateRoute>
            }
          />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
