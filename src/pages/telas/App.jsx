import { useState } from "react";
import { initialAlerts } from "./data.js";
import { Shell } from "./components/Layout.jsx";
import { Login } from "./screens/Login.jsx";
import { Dashboard } from "./screens/Dashboard.jsx";
import { Elders } from "./screens/Elders.jsx";
import { Medications } from "./screens/Medications.jsx";
import { Schedule } from "./screens/Schedule.jsx";
import { Dispenser } from "./screens/Dispenser.jsx";
import { History } from "./screens/History.jsx";
import { Alerts } from "./screens/Alerts.jsx";
import { Health } from "./screens/Health.jsx";

export default function App() {
  const [logged, setLogged] = useState(false);
  const [page, setPage] = useState("dashboard");
  const [alerts, setAlerts] = useState(initialAlerts);

  if (!logged) return <Login onLogin={() => setLogged(true)} />;

  const screens = {
    dashboard: <Dashboard setPage={setPage} />,
    elders: <Elders />,
    medications: <Medications />,
    schedule: <Schedule />,
    dispenser: <Dispenser />,
    history: <History />,
    alerts: <Alerts alerts={alerts} setAlerts={setAlerts} />,
    health: <Health />,
  };

  return (
    <Shell page={page} setPage={setPage} unread={alerts.length}>
      {screens[page]}
    </Shell>
  );
}
