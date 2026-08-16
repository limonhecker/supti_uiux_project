import { useEffect, useState } from "react";
import { Landing } from "./components/Landing";
import { Dashboard } from "./components/dashboard/Dashboard";

export default function App() {
  const [view, setView] = useState<"landing" | "app">("landing");

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return view === "landing" ? (
    <Landing onLaunch={() => setView("app")} />
  ) : (
    <Dashboard onExit={() => setView("landing")} />
  );
}
