/*
 * NAV_REGISTRY — single source of truth for role-based navigation.
 * Mirrors production `@/lib/nav-registry`. Each entry declares which roles may see it;
 * the shell filters to the verified persona's role (roles ⊆ VALID_ROLES).
 * Structure + labels derived from The_Bible_BackLog_Persona_Journeys_UI.md §Recommended Navigation.
 */

export const VALID_ROLES = ["MANAGER", "TENANT", "OWNER", "APPLICANT"];

// Personas (from the Bible). Each has a display identity used by the workspace switcher.
export const PERSONAS = {
  MANAGER: {
    role: "MANAGER",
    persona: "P-Mike",
    name: "Mike Alvarez",
    org: "Alvarez Property Group",
    initials: "MA",
    subtitle: "Property manager",
    home: "/dashboard",
  },
  TENANT: {
    role: "TENANT",
    persona: "P-Sarah",
    name: "Sarah Chen",
    org: "Unit 12B · Maple Court",
    initials: "SC",
    subtitle: "Tenant",
    home: "/home",
  },
  OWNER: {
    role: "OWNER",
    persona: "P-Rich",
    name: "Rich Donnelly",
    org: "Donnelly Holdings",
    initials: "RD",
    subtitle: "Owner",
    home: "/portfolio",
  },
  APPLICANT: {
    role: "APPLICANT",
    persona: "P-Jen",
    name: "Jen Park",
    org: "Application · Maple Court 7A",
    initials: "JP",
    subtitle: "Applicant",
    home: "/application",
  },
};

// icon = lucide-react name (rendered as a small inline glyph in the prototype).
export const NAV_REGISTRY = [
  // Manager / P-Mike — Dashboard, Portfolio, Payments, Collections, Maintenance, Screening, Notifications, Settings
  { href: "/dashboard",     label: "Dashboard",     icon: "layout-dashboard", roles: ["MANAGER"] },
  { href: "/portfolio",     label: "Portfolio",     icon: "building-2",       roles: ["MANAGER", "OWNER"] },
  { href: "/payments",      label: "Payments",      icon: "credit-card",      roles: ["MANAGER"] },
  { href: "/collections",   label: "Collections",   icon: "gavel",            roles: ["MANAGER"] },
  { href: "/maintenance",   label: "Maintenance",   icon: "wrench",           roles: ["MANAGER"] },
  { href: "/screening",     label: "Screening",     icon: "clipboard-check",  roles: ["MANAGER"] },
  { href: "/counsel",       label: "Counsel",       icon: "gavel",            roles: ["MANAGER"] },

  // Tenant / P-Sarah — Home, Payments, Maintenance, Assistant, Notifications, Profile
  { href: "/home",          label: "Home",          icon: "home",             roles: ["TENANT"] },
  { href: "/pay-rent",      label: "Pay rent",      icon: "credit-card",      roles: ["TENANT"] },
  { href: "/tenant/maintenance", label: "Maintenance", icon: "wrench",        roles: ["TENANT"] },
  { href: "/assistant",     label: "Assistant",     icon: "sparkles",         roles: ["TENANT"] },

  // Owner / P-Rich — Portfolio, Payouts, Reports, Notifications
  { href: "/payouts",       label: "Payouts",       icon: "banknote",         roles: ["OWNER"] },
  { href: "/reports",       label: "Reports",       icon: "file-bar-chart",   roles: ["OWNER"] },

  // Applicant / P-Jen — Application, Consent & Fee, Status, Notices (link-first, minimal)
  { href: "/application",   label: "Application",   icon: "file-text",        roles: ["APPLICANT"] },
  { href: "/application/status", label: "Status",   icon: "circle-dot",       roles: ["APPLICANT"] },

  // Shared tail
  { href: "/notifications", label: "Notifications", icon: "bell",             roles: ["MANAGER", "TENANT", "OWNER"] },
  { href: "/settings",      label: "Settings",      icon: "settings",         roles: ["MANAGER", "TENANT", "OWNER"] },
  { href: "/privacy",       label: "Privacy",       icon: "clipboard-check",  roles: ["TENANT"] },
  { href: "/profile",       label: "Profile",       icon: "user",             roles: ["TENANT"] },
];

export function navForRole(role) {
  return NAV_REGISTRY.filter((e) => e.roles.includes(role));
}
