import { useState } from "react";
import "./IntruderAlert.css";
import useIntruderTrigger from "../../hooks/useIntruderTrigger";

const IntruderAlert = () => {
  const triggered = useIntruderTrigger(15000);
  const [dismissed, setDismissed] = useState(false);

  const show = triggered && !dismissed;

  if (!show) return null;

  return (
    <div className="intruder-overlay screen-shake">
      <div className="intruder-box">
        <h2>Intruder Alert</h2>
        <p>⚠ Intruder Detected at Front Door</p>

        <button onClick={() => setDismissed(true)}>Lockdown</button>
      </div>
    </div>
  );
};

export default IntruderAlert;