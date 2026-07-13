/*
 * AppShell (Piece 2) — the authenticated app shell, v4 design system.
 * Mirrors production app/(app)/layout.tsx + ShellNav.tsx:
 *  - 240px tinted rail: workspace switcher (top) · role-filtered nav (mid) · user footer (bottom)
 *  - sticky ~54px top bar: page title/breadcrumb · ⌘K search · notifications · theme toggle
 *  - nav is filtered to the active persona's role from the single NAV_REGISTRY
 * Active nav row = floating surface card + 3px brand left edge (production pattern).
 */
import React from "react";
import { t } from "../../lib/tokens.js";
import { Icon } from "../ui/Icon.jsx";
import { navForRole, PERSONAS } from "../../lib/nav-registry.js";

function NavRow({ item, active, onNavigate }) {
  const [hover, setHover] = React.useState(false);
  return (
    <li>
      <a
        href={item.href}
        aria-current={active ? "page" : undefined}
        onClick={(e) => { e.preventDefault(); onNavigate(item.href); }}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          position: "relative", display: "flex", alignItems: "center", gap: 10,
          height: 38, padding: "0 12px", borderRadius: t.r, textDecoration: "none",
          fontSize: 13.5, fontWeight: active ? 600 : 500,
          color: active ? t.text : t.textSec,
          background: active ? t.surface : hover ? t.muted : "transparent",
          border: `1px solid ${active ? t.border : "transparent"}`,
          boxShadow: active ? t.shadowSm : "none",
          transition: "background 150ms ease-out",
        }}
      >
        {active && (
          <span aria-hidden style={{
            position: "absolute", left: 0, top: 8, bottom: 8, width: 3,
            borderRadius: t.rfull, background: t.primary,
          }} />
        )}
        <span style={{ color: active ? t.primary : t.textTer, display: "flex" }}>
          <Icon name={item.icon} size={18} />
        </span>
        {item.label}
      </a>
    </li>
  );
}

function WorkspaceSwitcher({ persona, onSwitch }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ position: "relative", padding: 12, borderBottom: `1px solid ${t.border}` }}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          width: "100%", display: "flex", alignItems: "center", gap: 10, padding: 8,
          background: "transparent", border: `1px solid ${t.border}`, borderRadius: t.r,
          cursor: "pointer", textAlign: "left", fontFamily: "inherit",
        }}
      >
        <span aria-hidden style={{
          width: 30, height: 30, borderRadius: 8, background: t.primary, color: "#fff",
          display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700, flexShrink: 0,
        }}>{persona.initials}</span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{persona.name}</span>
          <span style={{ display: "block", fontSize: 11, color: t.textTer, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{persona.org}</span>
        </span>
        <span style={{ color: t.textTer, display: "flex" }}><Icon name="chevron-down" size={16} /></span>
      </button>

      {open && (
        <div style={{
          position: "absolute", top: "100%", left: 12, right: 12, marginTop: 4, zIndex: 30,
          background: t.surface, border: `1px solid ${t.border}`, borderRadius: t.r, boxShadow: t.shadowMd, overflow: "hidden",
        }}>
          <div style={{ padding: "8px 12px", fontSize: 11, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: t.textTer }}>
            Switch persona (demo)
          </div>
          {Object.values(PERSONAS).map((p) => (
            <button key={p.role}
              onClick={() => { onSwitch(p.role); setOpen(false); }}
              style={{
                width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "8px 12px",
                background: p.role === persona.role ? t.primary50 : "transparent", border: "none",
                cursor: "pointer", textAlign: "left", fontFamily: "inherit",
              }}
            >
              <span aria-hidden style={{ width: 24, height: 24, borderRadius: 6, background: t.muted, color: t.textSec, display: "grid", placeItems: "center", fontSize: 10, fontWeight: 700 }}>{p.initials}</span>
              <span style={{ flex: 1 }}>
                <span style={{ display: "block", fontSize: 13, fontWeight: 500, color: t.text }}>{p.name}</span>
                <span style={{ display: "block", fontSize: 11, color: t.textTer }}>{p.subtitle} · {p.persona}</span>
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function TopBar({ title, breadcrumb, dark, onToggleTheme }) {
  return (
    <header style={{
      height: 54, flexShrink: 0, background: t.surface, borderBottom: `1px solid ${t.border}`,
      display: "flex", alignItems: "center", gap: 16, padding: "0 20px", position: "sticky", top: 0, zIndex: 20,
    }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        {breadcrumb && <div style={{ fontSize: 11, color: t.textTer }}>{breadcrumb}</div>}
        <div style={{ fontSize: 15, fontWeight: 600, color: t.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
      </div>

      <button style={{
        display: "inline-flex", alignItems: "center", gap: 8, height: 34, padding: "0 12px",
        background: t.bg, border: `1px solid ${t.border}`, borderRadius: t.r, cursor: "pointer",
        color: t.textTer, fontSize: 13, fontFamily: "inherit",
      }}>
        <Icon name="search" size={15} />
        <span>Search</span>
        <span style={{ marginLeft: 6, fontSize: 11, padding: "1px 5px", background: t.muted, borderRadius: 5, color: t.textSec }}>⌘K</span>
      </button>

      <button aria-label="Notifications" style={iconBtn}>
        <Icon name="bell" size={18} />
        <span aria-hidden style={{ position: "absolute", top: 6, right: 6, width: 7, height: 7, borderRadius: "50%", background: t.danger, border: `1.5px solid ${t.surface}` }} />
      </button>

      <button aria-label="Toggle theme" onClick={onToggleTheme} style={iconBtn}>
        <Icon name={dark ? "sun" : "moon"} size={18} />
      </button>
    </header>
  );
}

const iconBtn = {
  position: "relative", width: 34, height: 34, display: "grid", placeItems: "center",
  background: "transparent", border: `1px solid transparent`, borderRadius: t.r,
  cursor: "pointer", color: "var(--text-secondary)",
};

export function AppShell({ role, onSwitchRole, route, onNavigate, title, breadcrumb, dark, onToggleTheme, onSignOut, children }) {
  const persona = PERSONAS[role];
  const items = navForRole(role);
  const activeHref = items
    .filter((i) => (i.href === "/" ? route === "/" : route === i.href || route.startsWith(i.href + "/")))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <div style={{ display: "grid", gridTemplateColumns: "240px 1fr", minHeight: "100vh", background: t.bg, color: t.text }}>
      {/* Rail */}
      <nav aria-label="Primary" style={{ background: t.surface, borderRight: `1px solid ${t.border}`, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "14px 16px" }}>
          <span aria-hidden style={{ width: 26, height: 26, borderRadius: 7, background: t.ink, color: "#fff", display: "grid", placeItems: "center", fontSize: 13, fontWeight: 800 }}>D</span>
          <span style={{ fontSize: 15, fontWeight: 700, color: t.text, letterSpacing: "-0.01em" }}>DoorNexa</span>
        </div>

        <WorkspaceSwitcher persona={persona} onSwitch={onSwitchRole} />

        <ul style={{ listStyle: "none", margin: 0, padding: 10, display: "grid", gap: 2, alignContent: "start", flex: 1 }}>
          {items.map((item) => (
            <NavRow key={item.href} item={item} active={item.href === activeHref} onNavigate={onNavigate} />
          ))}
        </ul>

        {/* User footer */}
        <div style={{ borderTop: `1px solid ${t.border}`, padding: 12, display: "flex", alignItems: "center", gap: 10 }}>
          <span aria-hidden style={{ width: 30, height: 30, borderRadius: "50%", background: t.primary50, color: t.primary, display: "grid", placeItems: "center", fontSize: 12, fontWeight: 700 }}>{persona.initials}</span>
          <span style={{ flex: 1, minWidth: 0 }}>
            <span style={{ display: "block", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{persona.name}</span>
            <span style={{ display: "block", fontSize: 11, color: t.textTer }}>{persona.subtitle}</span>
          </span>
          <button aria-label="Sign out" onClick={onSignOut} style={{ ...iconBtn, width: 30, height: 30 }}>
            <Icon name="log-out" size={16} />
          </button>
        </div>
      </nav>

      {/* Work area */}
      <div style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar title={title} breadcrumb={breadcrumb} dark={dark} onToggleTheme={onToggleTheme} />
        <main style={{ flex: 1, padding: 24, overflowY: "auto" }}>{children}</main>
      </div>
    </div>
  );
}
