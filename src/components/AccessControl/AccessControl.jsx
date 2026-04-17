import { useState } from "react";
import "./AccessControl.css";
import { doors, visitor } from "../../data/mockData";

const AccessControl = () => {
  const [doorState, setDoorState] = useState(doors);
  const [visitorDecision, setVisitorDecision] = useState("PENDING");
  const [activeDoor, setActiveDoor] = useState(null);

  const toggleLock = (id) => {
    setActiveDoor(id);
    setDoorState((prev) =>
      prev.map((door) =>
        door.id === id ? { ...door, locked: !door.locked } : door
      )
    );

    window.setTimeout(() => setActiveDoor(null), 220);
  };

  return (
    <section className="access-container glass-panel">
      <h2>Access Control</h2>

      {doorState.map((door) => (
        <div key={door.id} className="door">
          <div className="door-meta">
            <span>{door.name}</span>
            <small className={`door-pill ${door.locked ? "pill-locked" : "pill-unlocked"}`}>
              {door.locked ? "Locked" : "Unlocked"}
            </small>
          </div>
          <button
            className={`lock-toggle ${door.locked ? "locked" : "unlocked"} ${
              activeDoor === door.id ? "toggle-pop" : ""
            }`}
            onClick={() => toggleLock(door.id)}
          >
            {door.locked ? "Unlock" : "Lock"}
          </button>
        </div>
      ))}

      <div className="visitor">
        <img src={visitor.image} alt={visitor.name} />
        <p>{visitor.name}</p>
        <small className={`visitor-status ${visitorDecision.toLowerCase()}`}>{visitorDecision}</small>

        <div className="actions">
          <button className="approve" onClick={() => setVisitorDecision("APPROVED")}>
            APPROVE
          </button>
          <button className="deny" onClick={() => setVisitorDecision("DENIED")}>
            DENY
          </button>
        </div>
      </div>
    </section>
  );
};

export default AccessControl;