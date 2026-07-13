import React from "react";
import { createRoot } from "react-dom/client";
import { GlobalKeyframes } from "./components/ui/index.jsx";
import { AppShell } from "./components/shell/AppShell.jsx";
import { PERSONAS } from "./lib/nav-registry.js";
import { ScreenForRoute } from "./pages/router.jsx";
import { LoginScreen, MfaScreen } from "./pages/AuthScreens.jsx";

function titleFor(route) {
  const parts = route.replace(/^\//, "").split("/").filter(Boolean);
  if (!parts.length) return "Home";
  return parts.map((s) => s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, " ")).join(" · ");
}

function App() {
  // auth phase: 'login' | 'mfa' | 'app'
  const [phase, setPhase] = React.useState("login");
  const [role, setRole] = React.useState("MANAGER");
  const [route, setRoute] = React.useState(PERSONAS["MANAGER"].home);
  const [dark, setDark] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function switchRole(r) {
    setRole(r);
    setRoute(PERSONAS[r].home);
  }
  function signOut() {
    setPhase("login");
  }

  if (phase === "login") return (<><GlobalKeyframes /><LoginScreen onSuccess={() => setPhase("mfa")} /></>);
  if (phase === "mfa") return (<><GlobalKeyframes /><MfaScreen onVerified={() => setPhase("app")} onBack={() => setPhase("login")} /></>);

  return (
    <>
      <GlobalKeyframes />
      <AppShell
        role={role}
        onSwitchRole={switchRole}
        route={route}
        onNavigate={setRoute}
        title={titleFor(route)}
        breadcrumb={PERSONAS[role].org}
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onSignOut={signOut}
      >
        <ScreenForRoute role={role} route={route} onNavigate={setRoute} />
      </AppShell>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
