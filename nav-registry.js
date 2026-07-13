/*
 * Agentic patterns (Piece 4) — the components that make autonomous agent actions
 * legible and trustworthy. Implements DESIGN-SYSTEM.md §10:
 *   §10.2 StagePipeline · §10.3 HoldWindowCard (trust centerpiece, live countdown)
 *   §10.4 AgentTimeline · §10.5 ComplianceBadge + ComplianceDrawer · §10.6 EscalationCard
 * Teal (--ai-*) is used only for agent meaning, never decoration.
 */
import React from "react";
import { t } from "../../lib/tokens.js";
import { Button, Badge } from "../ui/index.jsx";
import { Icon } from "../ui/Icon.jsx";

/* ---------------- §10.2 Stage pipeline ---------------- */
export function StagePipeline({ stages, currentKey }) {
  const idx = stages.findIndex((s) => s.key === currentKey);
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 0 }}>
      {stages.map((s, i) => {
        const done = i < idx;
        const current = i === idx;
        const color = done ? t.primary : current ? t.ai : t.border;
        const textColor = done ? t.textSec : current ? t.text : t.textTer;
        return (
          <React.Fragment key={s.key}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "0 0 auto", width: 92 }}>
              <span style={{
                width: 26, height: 26, borderRadius: "50%", display: "grid", placeItems: "center",
                background: done ? t.primary : current ? t.ai : t.surface,
                border: `2px solid ${color}`, color: done || current ? "#fff" : t.textTer,
                fontSize: 12, fontWeight: 700,
                boxShadow: current ? `0 0 0 4px color-mix(in srgb, ${t.ai} 18%, transparent)` : "none",
                animation: current ? "dn-pulse 1.6s ease-in-out infinite" : "none",
              }}>{done ? "✓" : i + 1}</span>
              <span style={{ fontSize: 10.5, fontWeight: current ? 600 : 500, color: textColor, marginTop: 6, textAlign: "center", lineHeight: 1.25 }}>{s.label}</span>
            </div>
            {i < stages.length - 1 && (
              <div style={{ flex: 1, height: 2, background: i < idx ? t.primary : t.border, marginTop: 12, minWidth: 12 }} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

/* ---------------- §10.3 Hold-window card (trust centerpiece) ---------------- */
export function HoldWindowCard({ data, onCancel, onEdit }) {
  const [left, setLeft] = React.useState(data.secondsLeft);
  const [why, setWhy] = React.useState(false);
  const [cancelled, setCancelled] = React.useState(false);

  React.useEffect(() => {
    if (cancelled || left <= 0) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [cancelled, left]);

  const pct = left / data.totalSeconds;
  const R = 34, C = 2 * Math.PI * R;
  const mm = String(Math.floor(left / 60)).padStart(1, "0");
  const ss = String(left % 60).padStart(2, "0");
  const fired = left <= 0 && !cancelled;

  return (
    <div style={{
      background: t.surface, border: `1px solid ${t.border}`, borderLeft: `4px solid ${t.ai}`,
      borderRadius: t.rlg, boxShadow: t.shadowMd, overflow: "hidden",
    }}>
      <div style={{ padding: 20, display: "flex", gap: 20, alignItems: "center" }}>
        {/* countdown ring */}
        <div style={{ position: "relative", width: 84, height: 84, flexShrink: 0 }}>
          <svg width="84" height="84" viewBox="0 0 84 84" style={{ transform: "rotate(-90deg)" }}>
            <circle cx="42" cy="42" r={R} fill="none" stroke={t.border} strokeWidth="6" />
            <circle cx="42" cy="42" r={R} fill="none" stroke={cancelled ? t.textTer : fired ? t.success : t.ai}
              strokeWidth="6" strokeLinecap="round"
              strokeDasharray={C} strokeDashoffset={C * (1 - pct)}
              style={{ transition: "stroke-dashoffset 1s linear" }} />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <span className="tabular" style={{ fontSize: 17, fontWeight: 700, color: cancelled ? t.textTer : t.text }}>
              {cancelled ? "—" : fired ? "sent" : `${mm}:${ss}`}
            </span>
          </div>
        </div>

        {/* copy + actions */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
            <Icon name="sparkles" size={16} style={{ color: t.ai }} />
            <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: t.ai }}>Agent action pending</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: t.text }}>
            {cancelled ? `${data.action} cancelled` : fired ? `${data.action} sent` : (
              <>Agent will send a <b>{data.action.toLowerCase()}</b> to {data.tenant} in <span className="tabular">{mm}:{ss}</span></>
            )}
          </div>
          <div style={{ fontSize: 13, color: t.textSec, marginTop: 2 }}>
            {data.unit} · Balance {data.balance} · {data.daysPastDue} days past due · via {data.channel}
          </div>

          {!cancelled && !fired && (
            <div style={{ display: "flex", gap: 8, marginTop: 12, alignItems: "center" }}>
              <Button variant="secondary" size="sm" onClick={() => { setCancelled(true); onCancel?.(); }}>Cancel</Button>
              <Button variant="ghost" size="sm" onClick={onEdit}>Edit draft</Button>
              <button onClick={() => setWhy((w) => !w)} style={{
                marginLeft: "auto", background: "none", border: "none", cursor: "pointer",
                color: t.textSec, fontSize: 13, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 4,
              }}>
                Why? <Icon name="chevron-down" size={14} style={{ transform: why ? "rotate(180deg)" : "none", transition: "transform 150ms" }} />
              </button>
            </div>
          )}
        </div>
      </div>

      {why && !cancelled && !fired && (
        <div style={{ padding: "0 20px 18px 20px" }}>
          <div style={{ background: t.ai50, borderRadius: t.r, padding: "12px 14px", fontSize: 13, color: t.ai800, display: "flex", gap: 10 }}>
            <Icon name="clipboard-check" size={16} style={{ flexShrink: 0, marginTop: 1 }} />
            <span>{data.why}</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- §10.5 Compliance badge + drawer ---------------- */
export function ComplianceBadge({ onClick, label = "FDCPA + Fair Housing ✓" }) {
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 6, cursor: "pointer",
      background: t.ai50, color: t.ai, border: `1px solid color-mix(in srgb, ${t.ai} 25%, transparent)`,
      padding: "3px 10px", borderRadius: t.rfull, fontSize: 11.5, fontWeight: 600, fontFamily: "inherit",
    }}>
      <Icon name="clipboard-check" size={13} /> {label}
    </button>
  );
}

export function ComplianceDrawer({ open, onClose, review }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(16,42,71,.32)", zIndex: 50,
      display: "flex", justifyContent: "flex-end", animation: "dn-fade 200ms ease-out",
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{
        width: 460, maxWidth: "92vw", height: "100%", background: t.surface, boxShadow: t.shadowLg,
        borderLeft: `3px solid ${t.ai}`, display: "flex", flexDirection: "column",
        animation: "dn-slide 250ms cubic-bezier(.16,1,.3,1)",
      }}>
        <div style={{ padding: "18px 22px", borderBottom: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 30, height: 30, borderRadius: 8, background: t.ai50, color: t.ai, display: "grid", placeItems: "center" }}>
              <Icon name="clipboard-check" size={17} />
            </span>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600 }}>Compliance review</div>
              <div style={{ fontSize: 12, color: t.textTer }}>Why this message was safe to send</div>
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" style={{ background: "none", border: "none", cursor: "pointer", color: t.textSec, fontSize: 20, lineHeight: 1 }}>×</button>
        </div>

        <div style={{ padding: 22, overflowY: "auto" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: t.successBg, color: t.success, padding: "5px 12px", borderRadius: t.rfull, fontSize: 13, fontWeight: 600, marginBottom: 18 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: t.success }} /> {review.decision}
          </div>

          {review.stages.map((s) => (
            <div key={s.name} style={{ marginBottom: 14, padding: 14, border: `1px solid ${t.border}`, borderRadius: t.r }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <Icon name="clipboard-check" size={15} style={{ color: t.ai }} />
                <span style={{ fontSize: 13.5, fontWeight: 600 }}>{s.name}</span>
                <Badge tone="ai">pass</Badge>
              </div>
              <div style={{ fontSize: 13, color: t.textSec }}>{s.note}</div>
            </div>
          ))}

          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: t.textTer, margin: "18px 0 8px" }}>Original vs final draft</div>
          <div style={{ padding: 12, borderRadius: t.r, background: t.dangerBg, border: `1px solid color-mix(in srgb, ${t.danger} 20%, transparent)`, marginBottom: 8 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.danger, marginBottom: 4 }}>ORIGINAL (rewritten)</div>
            <div style={{ fontSize: 13, color: t.textSec, textDecoration: "line-through", textDecorationColor: "color-mix(in srgb, var(--danger) 40%, transparent)" }}>{review.original}</div>
          </div>
          <div style={{ padding: 12, borderRadius: t.r, background: t.ai50, border: `1px solid color-mix(in srgb, ${t.ai} 25%, transparent)` }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: t.ai800, marginBottom: 4 }}>FINAL (sent)</div>
            <div style={{ fontSize: 13, color: t.text }}>{review.final}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- §10.4 Agent activity timeline ---------------- */
export function AgentTimeline({ items, onOpenCompliance }) {
  const iconFor = { reminder: "bell", late_fee: "credit-card", pre_demand: "file-text", demand_letter: "gavel", escalation: "sparkles", reply: "user" };
  return (
    <div style={{ position: "relative" }}>
      {items.map((it, i) => {
        if (it.inbound) {
          return (
            <div key={it.id} style={{ display: "flex", justifyContent: "flex-end", margin: "0 0 16px" }}>
              <div style={{ maxWidth: "78%" }}>
                <div style={{ background: t.muted, color: t.text, padding: "9px 13px", borderRadius: "14px 14px 4px 14px", fontSize: 13 }}>{it.text}</div>
                <div style={{ fontSize: 11, color: t.textTer, textAlign: "right", marginTop: 3 }}>{it.tenant || "Tenant"} · {it.when}</div>
              </div>
            </div>
          );
        }
        const esc = it.type === "escalation";
        return (
          <div key={it.id} style={{ display: "flex", gap: 12, marginBottom: 16, position: "relative" }}>
            {i < items.length - 1 && <span style={{ position: "absolute", left: 15, top: 32, bottom: -16, width: 2, background: t.border }} />}
            <span style={{
              width: 32, height: 32, borderRadius: "50%", flexShrink: 0, display: "grid", placeItems: "center", zIndex: 1,
              background: esc ? t.warningBg : t.ai50, color: esc ? t.warning : t.ai800,
            }}>
              <Icon name={iconFor[it.type] || "circle-dot"} size={15} />
            </span>
            <div style={{ flex: 1, paddingTop: 4 }}>
              <div style={{ fontSize: 13.5, color: t.text, fontWeight: esc ? 600 : 400 }}>{it.text}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4, flexWrap: "wrap" }}>
                {it.channel && it.channel !== "system" && <Badge tone="muted">{it.channel}</Badge>}
                <span style={{ fontSize: 11.5, color: t.textTer }}>{it.when}{it.cost ? ` · ${it.cost}` : ""}</span>
                {it.compliant && <ComplianceBadge onClick={onOpenCompliance} />}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* keyframes for drawer */
export function AgenticKeyframes() {
  return <style>{`
    @keyframes dn-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes dn-slide { from { transform: translateX(30px); opacity: .6; } to { transform: none; opacity: 1; } }
  `}</style>;
}
