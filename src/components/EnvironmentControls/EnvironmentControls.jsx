import { useEffect, useMemo, useState } from "react";
import "./EnvironmentControls.css";

const EnvironmentControls = ({ onLightChange }) => {
  const [temp, setTemp] = useState(22);
  const [light, setLight] = useState(50);
  const [battery] = useState(72);

  const batteryClass = useMemo(() => {
    if (battery > 60) {
      return "good";
    }

    if (battery > 30) {
      return "medium";
    }

    return "low";
  }, [battery]);

  useEffect(() => {
    if (typeof onLightChange === "function") {
      onLightChange(Number(light));
    }
  }, [light, onLightChange]);

  return (
    <section className="env-container glass-panel">
      <h2>Environment Controls</h2>

      <div className="control">
        <label>Temperature: {temp}°C</label>
        <input
          className="slider"
          type="range"
          min="16"
          max="30"
          value={temp}
          onChange={(e) => setTemp(Number(e.target.value))}
          style={{ "--filled": `${((temp - 16) / 14) * 100}%` }}
        />
      </div>

      <div className="control">
        <label>Light Intensity: {light}%</label>
        <input
          className="slider"
          type="range"
          min="0"
          max="100"
          value={light}
          onChange={(e) => setLight(Number(e.target.value))}
          style={{ "--filled": `${light}%` }}
        />
      </div>

      <div className="battery">
        <p>Backup Battery: {battery}%</p>
        <div className="bar">
          <div className={`fill ${batteryClass}`} style={{ width: `${battery}%` }}></div>
        </div>
      </div>
    </section>
  );
};

export default EnvironmentControls;