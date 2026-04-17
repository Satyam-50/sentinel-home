import { useMemo, useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import CameraGrid from "./components/CameraGrid/CameraGrid";
import AccessControl from "./components/AccessControl/AccessControl";
import SecurityLog from "./components/SecurityLog/SecurityLog";
import EnvironmentControls from "./components/EnvironmentControls/EnvironmentControls";
import IntruderAlert from "./components/IntruderAlert/IntruderAlert";
import Footer from "./components/Footer/Footer";
import "./App.css";

function App() {
  const [ambientLight, setAmbientLight] = useState(64);

  const shellStyle = useMemo(
    () => ({ "--ambient-glow": `${0.16 + ambientLight / 460}` }),
    [ambientLight]
  );

  return (
    <div className="app-shell" style={shellStyle}>
      <Navbar />

      <div className="content-wrap">
        <main className="dashboard-layout">
          <CameraGrid />
          <AccessControl />
        </main>

        <section className="dashboard-layout secondary-row">
          <SecurityLog />
          <EnvironmentControls onLightChange={setAmbientLight} />
        </section>
      </div>

      <Footer />

      <IntruderAlert />
    </div>
  );
}

export default App;