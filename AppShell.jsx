/*
 * DoorNexa UI primitives (Piece 1: Foundation).
 * shadcn/ui-equivalent components, token-driven, WCAG AA.
 * Mirrors DESIGN-SYSTEM.md §8. Claude Code maps these to real shadcn/ui primitives in prod.
 */
import React from "react";
import { t, statusColors } from "../../lib/tokens.js";

/* ---------------- Button ---------------- */
export function Button({ variant = "primary", size = "md", loading = false, disabled = false, icon = null, children, style = {}, ...props }) {
  const sizes = { sm: { h: 32, px: 12, fs: 13 }, md: { h: 40, px: 16, fs: 14 }, lg: { h: 48, px: 20, fs: 15 } };
  const s = sizes[size] || sizes.md;
  const variants = {
    primary:   { background: t.primary, color: "#fff", border: "1px solid transparent", boxShadow: t.shadowSm },
    secondary: { background: t.surface, color: t.text, border: `1px solid ${t.border}` },
    ghost:     { background: "transparent", color: t.text, border: "1px solid transparent" },
    ai:        { background: t.ai50, color: t.ai800, border: `1px solid color-mix(in srgb, ${t.ai} 30%, transparent)` },
    destructive:{ background: t.danger, color: "#fff", border: "1px solid transparent" },
  };
  const v = variants[variant] || variants.primary;
  const isOff = disabled || loading;
  return (
    <button
      disabled={isOff}
      style={{
        display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
        height: s.h, padding: `0 ${s.px}px`, fontSize: s.fs, fontWeight: 600,
        fontFamily: "inherit", borderRadius: t.r, cursor: isOff ? "not-allowed" : "pointer",
        opacity: isOff ? 0.5 : 1, transition: "background 150ms ease-out, box-shadow 150ms ease-out",
        ...v, ...style,
      }}
      onMouseEnter={(e) => { if (!isOff && variant === "primary") e.currentTarget.style.background = t.primaryHover; if (!isOff && (variant === "secondary" || variant === "ghost")) e.currentTarget.style.background = t.muted; }}
      onMouseLeave={(e) => { if (variant === "primary") e.currentTarget.style.background = t.primary; if (variant === "secondary" || variant === "ghost") e.currentTarget.style.background = v.background; }}
      {...props}
    >
      {loading && <Spinner />}
      {!loading && icon}
      {children}
    </button>
  );
}

function Spinner() {
  return (
    <span style={{
      width: 14, height: 14, borderRadius: "50%",
      border: "2px solid currentColor", borderTopColor: "transparent",
      display: "inline-block", animation: "dn-spin 700ms linear infinite",
    }} />
  );
}

/* ---------------- Card ---------------- */
export function Card({ children, header = null, footer = null, ai = false, style = {}, bodyStyle = {} }) {
  return (
    <div style={{
      background: t.surface, border: `1px solid ${t.border}`,
      borderRadius: t.rlg, boxShadow: t.shadowSm, overflow: "hidden",
      borderLeft: ai ? `3px solid ${t.ai}` : `1px solid ${t.border}`, ...style,
    }}>
      {header && (
        <div style={{
          padding: "14px 20px", borderBottom: `1px solid ${t.border}`,
          background: ai ? t.ai50 : "transparent",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          fontSize: 18, fontWeight: 600, color: t.text,
        }}>{header}</div>
      )}
      <div style={{ padding: 20, ...bodyStyle }}>{children}</div>
      {footer && <div style={{ padding: "14px 20px", borderTop: `1px solid ${t.border}` }}>{footer}</div>}
    </div>
  );
}

/* ---------------- Badge / StatusPill ---------------- */
export function StatusPill({ status = "info", label = null, dot = true }) {
  const c = statusColors[status] || statusColors.info;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: "3px 10px", borderRadius: t.rfull, fontSize: 12, fontWeight: 600,
      background: c.bg, color: c.fg,
    }}>
      {dot && <span style={{ width: 7, height: 7, borderRadius: "50%", background: c.fg }} />}
      {label || c.label}
    </span>
  );
}

export function Badge({ children, tone = "muted" }) {
  const tones = {
    muted: { bg: t.muted, fg: t.textSec },
    ai:    { bg: t.ai50, fg: t.ai800 },
    primary:{ bg: t.primary50, fg: t.primary },
  };
  const c = tones[tone] || tones.muted;
  return (
    <span style={{ padding: "2px 9px", borderRadius: t.rfull, fontSize: 11, fontWeight: 600, background: c.bg, color: c.fg }}>
      {children}
    </span>
  );
}

/* ---------------- StatCard (KPI) ---------------- */
export function StatCard({ label, value, delta = null, deltaDir = "up", sub = null }) {
  const good = deltaDir === "up";
  return (
    <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: t.rlg, boxShadow: t.shadowSm, padding: 20 }}>
      <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: t.textSec }}>{label}</div>
      <div className="tabular" style={{ fontSize: 30, fontWeight: 600, color: t.text, marginTop: 6, lineHeight: 1.1 }}>{value}</div>
      {delta && (
        <div style={{ fontSize: 12, marginTop: 6, color: good ? t.success : t.danger, display: "flex", alignItems: "center", gap: 4 }}>
          <span>{good ? "▲" : "▼"}</span><span className="tabular">{delta}</span>
          {sub && <span style={{ color: t.textTer, marginLeft: 4 }}>{sub}</span>}
        </div>
      )}
      {!delta && sub && <div style={{ fontSize: 12, marginTop: 6, color: t.textTer }}>{sub}</div>}
    </div>
  );
}

/* ---------------- Table ---------------- */
export function Table({ columns, rows, empty = "No records yet." }) {
  if (!rows || rows.length === 0) return <EmptyState title={empty} />;
  return (
    <div style={{ overflowX: "auto", border: `1px solid ${t.border}`, borderRadius: t.rlg, background: t.surface }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((c, i) => (
              <th key={i} style={{
                textAlign: c.align || "left", padding: "10px 14px",
                fontSize: 12, fontWeight: 600, letterSpacing: ".03em", textTransform: "uppercase",
                color: t.textSec, background: t.muted, borderBottom: `1px solid ${t.border}`,
                position: "sticky", top: 0, whiteSpace: "nowrap",
              }}>{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}
              style={{ height: 48, transition: "background 150ms" }}
              onMouseEnter={(e) => e.currentTarget.style.background = t.muted}
              onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
              {columns.map((c, ci) => (
                <td key={ci} className={c.numeric ? "tabular" : ""} style={{
                  textAlign: c.align || "left", padding: "10px 14px",
                  fontSize: 14, color: t.text, borderBottom: ri < rows.length - 1 ? `1px solid ${t.border}` : "none",
                  whiteSpace: c.wrap ? "normal" : "nowrap",
                }}>{c.render ? c.render(r) : r[c.key]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- Input ---------------- */
export function Input({ label, error = null, hint = null, required = false, ...props }) {
  return (
    <label style={{ display: "block" }}>
      {label && (
        <span style={{ display: "block", fontSize: 13, fontWeight: 600, color: t.text, marginBottom: 6 }}>
          {label}{required && <span style={{ color: t.danger }}> *</span>}
        </span>
      )}
      <input
        style={{
          width: "100%", height: 40, padding: "0 12px", fontSize: 14, fontFamily: "inherit",
          background: t.surface, color: t.text,
          border: `1px solid ${error ? t.danger : t.border}`, borderRadius: t.r, outline: "none",
        }}
        {...props}
      />
      {error && <span style={{ display: "block", fontSize: 12, color: t.danger, marginTop: 4 }}>{error}</span>}
      {!error && hint && <span style={{ display: "block", fontSize: 12, color: t.textTer, marginTop: 4 }}>{hint}</span>}
    </label>
  );
}

/* ---------------- Skeleton ---------------- */
export function Skeleton({ w = "100%", h = 16, r = 8 }) {
  return <div style={{ width: w, height: h, borderRadius: r, background: t.muted, animation: "dn-pulse 1.4s ease-in-out infinite" }} />;
}

/* ---------------- EmptyState ---------------- */
export function EmptyState({ title = "Nothing here yet", body = null, action = null, icon = "◦" }) {
  return (
    <div style={{ textAlign: "center", padding: "44px 20px", color: t.textSec }}>
      <div style={{ fontSize: 30, color: t.textTer, marginBottom: 10 }}>{icon}</div>
      <div style={{ fontSize: 15, fontWeight: 600, color: t.text }}>{title}</div>
      {body && <div style={{ fontSize: 13, marginTop: 6, maxWidth: 380, marginLeft: "auto", marginRight: "auto" }}>{body}</div>}
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}

/* ---------------- SectionHeader ---------------- */
export function SectionHeader({ title, sub = null, action = null }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 16, gap: 16, flexWrap: "wrap" }}>
      <div>
        <h1 style={{ margin: 0, fontSize: 24, fontWeight: 600, color: t.text, letterSpacing: "-0.01em" }}>{title}</h1>
        {sub && <p style={{ margin: "4px 0 0", fontSize: 14, color: t.textSec }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/* keyframes (injected once) */
export function GlobalKeyframes() {
  return (
    <style>{`
      @keyframes dn-spin { to { transform: rotate(360deg); } }
      @keyframes dn-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }
      @keyframes dn-ring { to { stroke-dashoffset: 0; } }
    `}</style>
  );
}
