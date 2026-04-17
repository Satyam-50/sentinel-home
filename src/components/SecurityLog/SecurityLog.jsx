import { useState } from "react";
import "./SecurityLog.css";
import { initialAlerts } from "../../data/mockData";

const SecurityLog = () => {
  const [alerts, setAlerts] = useState(initialAlerts);

  const dismissAlert = (id) => {
    setAlerts(alerts.filter((a) => a.id !== id));
  };

  return (
    <section className="log-container glass-panel">
      <h2>Security Log</h2>

      {alerts.length === 0 ? (
        <p className="empty-log">All alerts dismissed</p>
      ) : (
        alerts.map((alert) => (
          <article key={alert.id} className={`alert ${alert.level}`}>
            <div>
              <p className="meta">
                {alert.time} | {alert.location}
              </p>
              <p className="type">{alert.type}</p>
            </div>

            <button onClick={() => dismissAlert(alert.id)}>Dismiss</button>
          </article>
        ))
      )}
    </section>
  );
};

export default SecurityLog;