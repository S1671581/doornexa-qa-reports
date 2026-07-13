/*
 * DoorNexa Design Tokens
 * Source of truth: DESIGN-SYSTEM.md (Suman, 2026-07-07)
 * These are the EXACT production tokens. Do not hardcode hex/px anywhere else —
 * reference these variables (or the Tailwind theme that maps to them).
 */

:root {
  /* ---- brand ---- */
  --brand-ink: #0E2A47;              /* sidebar, headings, high-contrast text */

  /* ---- primary (blue = interactive/brand) ---- */
  --primary-50:  #EFF4FF;
  --primary-100: #DBE6FF;
  --primary-300: #93B4FF;
  --primary-500: #3B73F0;
  --primary-600: #2563EB;            /* primary buttons, links, active nav, focus */
  --primary-700: #1D4ED8;            /* hover/pressed */
  --primary-900: #1E3A8A;

  /* ---- ai (teal = AI/agent ONLY, never decorative) ---- */
  --ai-50:  #ECFDF8;
  --ai-100: #D7FAEF;
  --ai-300: #5EE6CE;
  --ai-500: #14B8A6;                 /* agent surfaces, "AI did this", compliance-pass */
  --ai-600: #0D9488;
  --ai-800: #115E59;

  /* ---- neutrals (slate) ---- */
  --bg: #F7F9FC;                     /* app canvas */
  --surface: #FFFFFF;                /* cards, panels, tables */
  --border: #E6EAF0;                 /* hairline borders, dividers */
  --muted: #F1F4F9;                  /* subtle fills, hover, skeletons */
  --text: #0F172A;                   /* primary text */
  --text-secondary: #475569;         /* secondary text, labels */
  --text-tertiary: #94A3B8;          /* hints, placeholders, disabled */

  /* ---- semantic ---- */
  --success: #16A34A;  --success-bg: #ECFDF3;
  --warning: #D97706;  --warning-bg: #FFF7ED;
  --danger:  #DC2626;  --danger-bg:  #FEF2F2;
  --info:    #2563EB;

  /* ---- shape ---- */
  --radius-sm: 8px;
  --radius: 12px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  /* ---- elevation ---- */
  --shadow-xs: 0 1px 2px rgba(16,42,71,.06);
  --shadow-sm: 0 1px 3px rgba(16,42,71,.08), 0 1px 2px rgba(16,42,71,.04);
  --shadow-md: 0 6px 16px rgba(16,42,71,.10);
  --shadow-lg: 0 16px 40px rgba(16,42,71,.16);

  /* ---- type ---- */
  --font-sans: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  /* ---- layout ---- */
  --sidebar-w: 264px;
  --sidebar-collapsed-w: 72px;
  --topbar-h: 56px;
}

.dark {
  --brand-ink: #0B1220;
  --bg: #0B1220;
  --surface: #111A2B;
  --border: #1E293B;
  --muted: #172033;
  --text: #E6EDF6;
  --text-secondary: #9FB0C3;
  --text-tertiary: #64748B;
  --primary-600: #3B82F6;
  --primary-50: #13233F;
  --primary-100: #17325C;
  --ai-500: #2DD4BF;
  --ai-50: #0C2A26;
  --ai-100: #123A34;
  --success-bg: #0C2A1C;
  --warning-bg: #2A1E0C;
  --danger-bg: #2A1212;
}

/* ---- base ---- */
* { box-sizing: border-box; }
html, body, #root { height: 100%; }
body {
  margin: 0;
  font-family: var(--font-sans);
  background: var(--bg);
  color: var(--text);
  font-size: 14px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
.tabular { font-variant-numeric: tabular-nums; }

/* focus ring — WCAG AA, primary-600, 2px, 2px offset */
:focus-visible {
  outline: 2px solid var(--primary-600);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}

@media (prefers-reduced-motion: reduce) {
  * { transition: none !important; animation: none !important; }
}
