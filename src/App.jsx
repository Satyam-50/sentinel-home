import { useEffect, useMemo, useState } from "react";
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
  const [theme, setTheme] = useState(() => {
    const savedTheme = window.localStorage.getItem("sentinel-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("sentinel-theme", theme);
  }, [theme]);

  const shellStyle = useMemo(
    () => ({ "--ambient-glow": `${0.16 + ambientLight / 460}` }),
    [ambientLight]
  );

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app-shell" style={shellStyle}>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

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