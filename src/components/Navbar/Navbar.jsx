import { useEffect, useState } from "react";
import "./Navbar.css";

const Navbar = ({ theme, onToggleTheme }) => {
  const [time, setTime] = useState(
    new Date().toLocaleTimeString("en-GB", { hour12: false })
  );
  const [date, setDate] = useState(
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-GB", { hour12: false }));
      setDate(
        new Date().toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="navbar glass-panel">
      <div className="left-info">
        <p className="navbar-caption">Smart Security Dashboard</p>
        <h1>Sentinel Home</h1>
        <div className="chip-row">
          <span className="status-chip online">System Armed</span>
          <span className="status-chip neutral">4 Feeds Live</span>
        </div>
      </div>
      <div className="right-info">
        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "Light Mode" : "Dark Mode"}
        </button>

        <div className="time-box">
          <p>Live Time</p>
          <span>{time}</span>
          <small>{date}</small>
        </div>
      </div>
    </header>
  );
};

export default Navbar;