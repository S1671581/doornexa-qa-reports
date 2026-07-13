/*
 * Shared token-driven style helpers.
 * Every value references a CSS variable from tokens.css — no literal hex/px in components.
 * In production these map to Tailwind classes (see DESIGN-SYSTEM.md §15.2); here we expose
 * them as plain style objects so the prototype runs with zero build config while staying
 * 1:1 with the token names Claude Code will wire into tailwind.config.ts.
 */

export const t = {
  // colors
  ink: "var(--brand-ink)",
  primary: "var(--primary-600)",
  primaryHover: "var(--primary-700)",
  primary50: "var(--primary-50)",
  ai: "var(--ai-500)",
  ai50: "var(--ai-50)",
  ai800: "var(--ai-800)",
  bg: "var(--bg)",
  surface: "var(--surface)",
  border: "var(--border)",
  muted: "var(--muted)",
  text: "var(--text)",
  textSec: "var(--text-secondary)",
  textTer: "var(--text-tertiary)",
  success: "var(--success)", successBg: "var(--success-bg)",
  warning: "var(--warning)", warningBg: "var(--warning-bg)",
  danger: "var(--danger)", dangerBg: "var(--danger-bg)",
  // shape
  rsm: "var(--radius-sm)",
  r: "var(--radius)",
  rlg: "var(--radius-lg)",
  rfull: "var(--radius-full)",
  // elevation
  shadowSm: "var(--shadow-sm)",
  shadowMd: "var(--shadow-md)",
  shadowLg: "var(--shadow-lg)",
};

// semantic status → token mapping (never color-only; callers pair with icon/label)
export const statusColors = {
  paid:        { fg: t.success, bg: t.successBg, label: "Paid" },
  compliant:   { fg: t.ai,      bg: t.ai50,      label: "Compliant" },
  overdue:     { fg: t.warning, bg: t.warningBg, label: "Overdue" },
  failed:      { fg: t.danger,  bg: t.dangerBg,  label: "Failed" },
  delinquent:  { fg: t.danger,  bg: t.dangerBg,  label: "Delinquent" },
  pending:     { fg: t.primary, bg: t.primary50, label: "Pending" },
  info:        { fg: t.primary, bg: t.primary50, label: "Info" },
};
