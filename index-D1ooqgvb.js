/*
 * Final screens: Owner P&L statement detail (E5-S3), Tenant Privacy / DSR (E11-S4).
 * Routes: /reports/detail · /privacy
 */
import React from "react";
import { t } from "../lib/tokens.js";
import { Card, Button, Badge, StatusPill, SectionHeader } from "../components/ui/index.jsx";
import { Icon } from "../components/ui/Icon.jsx";
import { pnlStatement, dsrState } from "../data/mock.js";

/* -------- Owner P&L statement (/reports/detail) -------- */
export function PnlStatementScreen({ onNavigate }) {
  const s = pnlStatement;
  const Line = ({ label, amount, strong, muted }) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "9px 0", borderBottom: `1px solid ${t.border}` }}>
      <span style={{ fontSize: 13.5, color: muted ? t.textSec : t.text, fontWeight: strong ? 700 : 400 }}>{label}</span>
      <span className="tabular" style={{ fontSize: 13.5, fontWeight: strong ? 700 : 500 }}>{amount}</span>
    </div>
  );
  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <button onClick={() => onNavigate?.("/reports")} style={{ background: "none", border: "none", color: t.textSec, cursor: "pointer", fontSize: 13, fontFamily: "inherit", display: "flex", alignItems: "center", gap: 6, marginBottom: 10, padding: 0 }}>
        <Icon name="chevron-down" size={15} style={{ transform: "rotate(90deg)" }} /> Reports
      </button>
      <SectionHeader title={`P&L — ${s.period}`} sub={s.property} action={<Button variant="secondary" icon={<Icon name="file-text" size={15} />}>Download PDF</Button>} />
      <Card>
        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: t.textSec, marginBottom: 6 }}>Income</div>
        {s.income.map((r) => <Line key={r.label} {...r} muted />)}
        <Line label="Total income" amount={s.incomeTotal} strong />

        <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: t.textSec, margin: "18px 0 6px" }}>Expenses</div>
        {s.expenses.map((r) => <Line key={r.label} {...r} muted />)}
        <Line label="Total expenses" amount={s.expenseTotal} strong />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 18, padding: "16px 18px", background: t.ai50, borderRadius: t.r }}>
          <span style={{ fontSize: 15, fontWeight: 700, color: t.ai800 }}>Net payout</span>
          <span className="tabular" style={{ fontSize: 24, fontWeight: 800, color: t.ai800 }}>{s.net}</span>
        </div>
      </Card>
    </div>
  );
}

/* -------- Tenant Privacy / DSR (/privacy) -------- */
export function PrivacyScreen() {
  const [requested, setRequested] = React.useState(false);
  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <SectionHeader title="Privacy & your data" sub="See what we hold, export it, or request deletion." />

      <Card header="Export your data" style={{ marginBottom: 16 }}>
        <p style={{ margin: "0 0 14px", fontSize: 13.5, color: t.textSec }}>Download a copy of everything associated with your account — profile, lease, payments, and messages. Ready within 24 hours.</p>
        <Button icon={<Icon name="file-text" size={15} />}>Request data export</Button>
        {dsrState.requests.length > 0 && (
          <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${t.border}` }}>
            <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".04em", textTransform: "uppercase", color: t.textTer, marginBottom: 8 }}>Past requests</div>
            {dsrState.requests.map((r) => (
              <div key={r.id} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
                <StatusPill status="paid" label={r.status} />
                <span style={{ color: t.textSec }}>{r.type} · {r.when}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card header="Delete your data">
        <p style={{ margin: "0 0 14px", fontSize: 13.5, color: t.textSec }}>You can request deletion of your personal data. Some records must be retained for legal and tax reasons (for example, payment history for 7 years) — those are kept only as required by law.</p>
        {!requested ? (
          <Button variant="destructive" onClick={() => setRequested(true)}>Request account deletion</Button>
        ) : (
          <div style={{ display: "flex", gap: 10, alignItems: "flex-start", background: t.warningBg, border: `1px solid color-mix(in srgb, ${t.warning} 30%, transparent)`, borderRadius: t.r, padding: "12px 14px" }}>
            <Icon name="clipboard-check" size={16} style={{ color: t.warning, flexShrink: 0, marginTop: 1 }} />
            <div style={{ fontSize: 13, color: t.text }}>
              <b>Deletion request submitted.</b> We'll verify your identity and process it within 30 days. You'll get a confirmation email, and legally-retained records will be noted.
            </div>
          </div>
        )}
        <p style={{ fontSize: 11.5, color: t.textTer, marginTop: 12, marginBottom: 0 }}>Your privacy rights are handled per applicable law (e.g. CCPA). Contact your property manager with questions.</p>
      </Card>
    </div>
  );
}
