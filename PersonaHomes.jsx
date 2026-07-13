/*
 * Mock data for the prototype — shapes mirror the production digest (OverdueRow, payout,
 * agent-run, application). Values are realistic and internally consistent so the CRO/PM
 * review reads like production. Claude Code swaps these for server loaders 1:1.
 */

// ---- Manager: KPI + overdue + agent activity (P-Mike) ----
export const managerKpis = [
  { label: "Collected MTD", value: "$48,250", delta: "12%", deltaDir: "up", sub: "vs last mo" },
  { label: "Overdue", value: "7", delta: "3", deltaDir: "down", sub: "tenants" },
  { label: "Occupancy", value: "94%", delta: "2%", deltaDir: "up", sub: "48 of 51 units" },
  { label: "Resolution rate", value: "82%", delta: "5%", deltaDir: "up", sub: "collections" },
];

export const overdueRows = [
  { id: "L-2041", tenant: "Dana Lopez",    property: "Maple Court",   unit: "9C",  outstanding: "$2,400", days: 21, status: "delinquent", stage: "pre_demand" },
  { id: "L-2044", tenant: "Sarah Chen",    property: "Maple Court",   unit: "12B", outstanding: "$1,850", days: 3,  status: "overdue",    stage: "friendly_reminder" },
  { id: "L-2050", tenant: "Ivan Petrov",   property: "Cedar Point",   unit: "3A",  outstanding: "$1,600", days: 8,  status: "overdue",    stage: "late_fee_notice" },
  { id: "L-2055", tenant: "Amara Okafor",  property: "Cedar Point",   unit: "7D",  outstanding: "$3,120", days: 34, status: "delinquent", stage: "demand_letter" },
  { id: "L-2061", tenant: "Leo Martins",   property: "Birch Terrace", unit: "1B",  outstanding: "$975",   days: 5,  status: "overdue",    stage: "friendly_reminder" },
  { id: "L-2066", tenant: "Priya Nair",    property: "Maple Court",   unit: "5A",  outstanding: "$1,850", days: 12, status: "overdue",    stage: "late_fee_notice" },
  { id: "L-2071", tenant: "Tom Becker",    property: "Cedar Point",   unit: "11C", outstanding: "$2,050", days: 27, status: "delinquent", stage: "pre_demand" },
  { id: "L-2078", tenant: "Grace Kim",     property: "Birch Terrace", unit: "4B",  outstanding: "$1,200", days: 6,  status: "overdue",    stage: "friendly_reminder" },
  { id: "L-2085", tenant: "Omar Haddad",   property: "Maple Court",   unit: "8D",  outstanding: "$1,750", days: 15, status: "overdue",    stage: "late_fee_notice" },
];

// list of properties for filter dropdowns
export const propertyNames = ["Maple Court", "Cedar Point", "Birch Terrace"];

export const aging = [
  { bucket: "1–5 days", count: 2, tone: "warning" },
  { bucket: "6–15 days", count: 2, tone: "warning" },
  { bucket: "16–30 days", count: 1, tone: "danger" },
  { bucket: "30+ days", count: 2, tone: "danger" },
];

// agent activity timeline — each is a compliance-reviewed action (P-Mike supervises)
export const agentActivity = [
  { id: "A-901", tenant: "Amara Okafor", channel: "email", action: "Sent demand-letter draft for review", when: "2 min ago", compliant: true, cost: "$0.04" },
  { id: "A-902", tenant: "Dana Lopez",   channel: "SMS",   action: "Sent pre-demand reminder",            when: "1 hr ago", compliant: true, cost: "$0.02" },
  { id: "A-903", tenant: "Ivan Petrov",  channel: "email", action: "Applied late fee ($75, under cap)",   when: "3 hr ago", compliant: true, cost: "$0.03" },
];

// one pending agent action, mid hold-window (feeds the agentic pattern in Piece 4)
export const pendingAction = {
  tenant: "Amara Okafor", unit: "7D", type: "Demand letter",
  secondsLeft: 272, stage: "demand_letter",
};

// ---- Tenant: home (P-Sarah) ----
export const tenantAccount = {
  name: "Sarah Chen", unit: "12B", property: "Maple Court",
  balance: "$1,850", dueDate: "Due Aug 1", status: "overdue", daysLate: 3,
  autopay: false, method: "Visa ending 4242",
  lease: { term: "12-month", ends: "May 31, 2027", rent: "$1,850/mo" },
};

export const tenantActivity = [
  { id: "P-771", label: "Rent payment", amount: "$1,850", when: "Jul 1", status: "paid" },
  { id: "P-762", label: "Rent payment", amount: "$1,850", when: "Jun 1", status: "paid" },
  { id: "P-750", label: "Late fee",     amount: "$75",    when: "May 6", status: "paid" },
];

// ---- Owner: portfolio + payouts (P-Rich) ----
export const ownerKpis = [
  { label: "Net payout MTD", value: "$12,840", delta: "4%", deltaDir: "up", sub: "vs last mo" },
  { label: "Properties", value: "3", sub: "8 units" },
  { label: "Occupancy", value: "88%", delta: "1%", deltaDir: "down", sub: "7 of 8 units" },
  { label: "Next payout", value: "Aug 5", sub: "estimated" },
];

export const payoutRows = [
  { id: "PO-330", period: "Jul 2026", gross: "$15,600", fee: "$1,560", reserve: "$1,200", net: "$12,840", status: "pending" },
  { id: "PO-318", period: "Jun 2026", gross: "$15,600", fee: "$1,560", reserve: "$1,200", net: "$12,840", status: "paid" },
  { id: "PO-305", period: "May 2026", gross: "$14,800", fee: "$1,480", reserve: "$1,100", net: "$12,220", status: "paid" },
  { id: "PO-291", period: "Apr 2026", gross: "$15,600", fee: "$1,560", reserve: "$1,200", net: "$12,840", status: "failed" },
];

// ---- Applicant: application (P-Jen) ----
export const application = {
  unit: "Maple Court — Unit 7A", rent: "$1,950/mo", available: "Aug 15, 2026",
  fee: "$45", steps: [
    { key: "contact",  label: "Contact & address", done: true },
    { key: "employ",   label: "Employment & income", done: true },
    { key: "consent",  label: "FCRA consent", done: false, current: true },
    { key: "fee",      label: "Screening fee", done: false },
    { key: "outcome",  label: "Outcome", done: false },
  ],
};

// ---- Collections console (P-Mike supervises the agent) ----
// 6 stages per DESIGN-SYSTEM.md §10.2
export const STAGES = [
  { key: "friendly_reminder", label: "Friendly reminder" },
  { key: "late_fee_notice",   label: "Late-fee notice" },
  { key: "pre_demand",        label: "Pre-demand" },
  { key: "demand_letter",     label: "Demand letter" },
  { key: "eviction_handoff",  label: "Eviction handoff" },
];

// the pending action mid hold-window = the trust centerpiece
export const holdWindow = {
  tenant: "Amara Okafor", unit: "Cedar Point · 7D", balance: "$3,120", daysPastDue: 34,
  action: "Demand letter", channel: "email", stage: "demand_letter",
  totalSeconds: 300, secondsLeft: 272,
  why: "Balance is 34 days past due and two prior reminders went unanswered. Jurisdiction (TX) permits a demand letter after 30 days. The draft passed FDCPA and Fair-Housing review.",
};

// active collections cases for the console list
export const collectionsCases = [
  { id: "C-3001", tenant: "Amara Okafor", unit: "7D", balance: "$3,120", daysPastDue: 34, stage: "demand_letter",   nextAction: "Demand letter", countdown: "4:32", risk: "high" },
  { id: "C-3002", tenant: "Dana Lopez",   unit: "9C", balance: "$2,400", daysPastDue: 21, stage: "pre_demand",      nextAction: "Pre-demand call", countdown: "—", risk: "high" },
  { id: "C-3003", tenant: "Ivan Petrov",  unit: "3A", balance: "$1,600", daysPastDue: 8,  stage: "late_fee_notice", nextAction: "Late-fee notice", countdown: "—", risk: "med" },
  { id: "C-3004", tenant: "Leo Martins",  unit: "1B", balance: "$975",   daysPastDue: 5,  stage: "friendly_reminder",nextAction: "Reminder", countdown: "—", risk: "low" },
];

// compliance review record (opens in a drawer when the badge is clicked)
export const complianceReview = {
  decision: "Approved",
  stages: [
    { name: "FDCPA", result: "pass", note: "No prohibited language, hours, or third-party disclosure. Validation notice present." },
    { name: "Fair Housing", result: "pass", note: "No protected-class references. Tone neutral and factual." },
  ],
  original: "You need to pay your overdue balance of $3,120 immediately or we will start eviction and take further action against you.",
  final: "This is a formal notice regarding your past-due balance of $3,120. Please contact us within 7 days to arrange payment or discuss options. You have the right to dispute this debt.",
};

// agent activity timeline for the focused case
export const caseTimeline = [
  { id: "T1", type: "reminder", channel: "SMS",   text: "Friendly reminder sent", when: "Jul 2, 9:04 AM", compliant: true, cost: "$0.02" },
  { id: "T2", type: "reply",    channel: "SMS",   text: "\u201cI'll pay next week\u201d", when: "Jul 3, 6:12 PM", inbound: true },
  { id: "T3", type: "late_fee", channel: "email", text: "Late-fee notice sent ($75, under cap)", when: "Jul 6, 8:00 AM", compliant: true, cost: "$0.03" },
  { id: "T4", type: "pre_demand", channel: "email", text: "Pre-demand notice sent", when: "Jul 20, 8:00 AM", compliant: true, cost: "$0.04" },
  { id: "T5", type: "escalation", channel: "system", text: "Escalated to operator — demand letter needs approval", when: "2 min ago" },
];

// ---- Inner screens ----

// Tenant: pay rent
export const payRent = {
  balance: "$1,850", dueDate: "Aug 1, 2026", surcharge: "$0 (ACH)",
  methods: [
    { id: "pm1", label: "Visa ending 4242", kind: "card", default: true },
    { id: "pm2", label: "Chase checking ••6789", kind: "ach", default: false },
  ],
};

// Tenant + Manager: maintenance tickets
export const maintenanceTickets = [
  { id: "MT-410", title: "Kitchen faucet leaking", unit: "12B", tenant: "Sarah Chen", priority: "normal", status: "open", when: "2 days ago", emergency: false },
  { id: "MT-408", title: "No hot water", unit: "7D", tenant: "Amara Okafor", priority: "emergency", status: "open", when: "40 min ago", emergency: true },
  { id: "MT-405", title: "Front door lock sticky", unit: "3A", tenant: "Ivan Petrov", priority: "low", status: "in_progress", when: "5 days ago", emergency: false },
  { id: "MT-399", title: "Dishwasher not draining", unit: "9C", tenant: "Dana Lopez", priority: "normal", status: "resolved", when: "1 wk ago", emergency: false },
];

// Tenant: assistant chat
export const assistantThread = [
  { role: "assistant", text: "Hi Sarah — I can help with your balance, lease, or payments. What do you need?" },
  { role: "user", text: "What's my current balance and when is it due?" },
  { role: "assistant", text: "Your current balance is $1,850, due Aug 1. It's 3 days past due, so a late fee may apply. Want me to open the payment screen or set up autopay?" },
  { role: "user", text: "Can I set up a payment plan?" },
  { role: "assistant", text: "I've flagged this for your property manager — payment plans need a person to approve. They'll reach out with options. Anything else I can help with?" },
];

// Manager: property portfolio
export const properties = [
  { id: "P-01", name: "Maple Court", address: "120 Maple Ave", units: 24, occupied: 23, type: "Apartment", status: "active" },
  { id: "P-02", name: "Cedar Point", address: "88 Cedar St", units: 18, occupied: 16, type: "Apartment", status: "active" },
  { id: "P-03", name: "Birch Terrace", address: "45 Birch Ln", units: 9, occupied: 9, type: "Townhome", status: "active" },
];

// Manager: screening review
export const screeningReview = {
  applicant: "Jen Park", unit: "Maple Court · 7A",
  recommendation: "Conditional", income: "$68,400/yr", ratio: "2.9x rent",
  factors: [
    { label: "Income-to-rent ratio", value: "2.9x (meets 2.5x min)", ok: true },
    { label: "Credit score band", value: "Fair (640–679)", ok: true },
    { label: "Prior eviction records", value: "None found", ok: true },
    { label: "Employment verified", value: "Yes — 2 yrs current employer", ok: true },
    { label: "Recommendation", value: "Conditional: request 1.5x deposit", ok: false },
  ],
};

// Owner: reports
export const ownerReports = [
  { id: "R-07", name: "July 2026 Owner P&L", period: "Jul 2026", type: "PDF", when: "Aug 5" },
  { id: "R-06", name: "June 2026 Owner P&L", period: "Jun 2026", type: "PDF", when: "Jul 5" },
  { id: "R-05", name: "May 2026 Owner P&L", period: "May 2026", type: "PDF", when: "Jun 5" },
  { id: "R-Q2", name: "Q2 2026 Summary", period: "Q2 2026", type: "PDF", when: "Jul 8" },
];

// Shared: notifications
export const notifications = [
  { id: "N-1", text: "Demand letter for Amara Okafor needs your approval", when: "2 min ago", unread: true, kind: "action" },
  { id: "N-2", text: "Emergency maintenance ticket at Cedar Point 7D", when: "40 min ago", unread: true, kind: "alert" },
  { id: "N-3", text: "Payout PO-330 scheduled for Aug 5", when: "3 hr ago", unread: false, kind: "info" },
  { id: "N-4", text: "Rent payment received from Marcus Reid", when: "Yesterday", unread: false, kind: "info" },
];

// ---- Property detail (E3-S6) ----
export const propertyDetail = {
  id: "P-01", name: "Maple Court", address: "120 Maple Ave, Austin, TX", type: "Apartment", status: "active",
  financial: { leaseCount: 24, monthlyRent: "$44,400", paymentsCollected: "$486,200", openTickets: 2 },
  leases: [
    { id: "LS-101", tenant: "Sarah Chen", unit: "12B", status: "active", rent: "$1,850", start: "Jun 1, 2026", end: "May 31, 2027" },
    { id: "LS-102", tenant: "Marcus Reid", unit: "4A", status: "active", rent: "$1,750", start: "Mar 1, 2026", end: "Feb 28, 2027" },
    { id: "LS-103", tenant: "Nina Rao", unit: "2C", status: "ending", rent: "$1,600", start: "Aug 1, 2025", end: "Jul 31, 2026" },
  ],
  payments: [
    { id: "PM-771", tenant: "Marcus Reid", status: "paid", amount: "$1,750", date: "Jul 1" },
    { id: "PM-770", tenant: "Sarah Chen", status: "overdue", amount: "$1,850", date: "Aug 1" },
    { id: "PM-762", tenant: "Nina Rao", status: "failed", amount: "$1,600", date: "Jul 1" },
  ],
  maintenance: [
    { id: "MT-410", title: "Kitchen faucet leaking", status: "open", date: "2 days ago" },
    { id: "MT-399", title: "Dishwasher not draining", status: "resolved", date: "1 wk ago" },
  ],
};

// ---- Counsel: certification status & dependency tracker (E20-S7) ----
export const counselRetainedAt = "May 2026";
export const counselStats = { total: 10, fullySignedOff: 6, pending: 3, expired: 1 };
// regime bundle: FDCPA / FCRA / Fair Housing / TCPA
export const counselRows = [
  { state: "TX", version: "v1.3", effective: "signed",  buildable: "live", fdcpa: "signed", fcra: "signed", fh: "signed", tcpa: "signed" },
  { state: "CA", version: "v1.2", effective: "signed",  buildable: "live", fdcpa: "signed", fcra: "signed", fh: "signed", tcpa: "signed" },
  { state: "NY", version: "v1.1", effective: "pending", buildable: "draft", fdcpa: "signed", fcra: "pending", fh: "signed", tcpa: "pending" },
  { state: "FL", version: "v1.0", effective: "signed",  buildable: "live", fdcpa: "signed", fcra: "signed", fh: "signed", tcpa: "signed" },
  { state: "IL", version: "v0.9", effective: "pending", buildable: "draft", fdcpa: "pending", fcra: "pending", fh: "signed", tcpa: "signed" },
  { state: "WA", version: "v1.0", effective: "expired", buildable: "draft", fdcpa: "expired", fcra: "signed", fh: "signed", tcpa: "signed" },
];

// ---- Lease detail (E-lease) ----
export const leaseDetail = {
  id: "LS-101", tenant: "Sarah Chen", unit: "Maple Court · 12B", status: "active",
  rent: "$1,850/mo", start: "Jun 1, 2026", end: "May 31, 2027", deposit: "$1,850",
  fees: [
    { id: "F-1", name: "Late fee", type: "Recurring", cadence: "Per occurrence", amount: "$75" },
    { id: "F-2", name: "Pet rent", type: "Recurring", cadence: "Monthly", amount: "$35" },
    { id: "F-3", name: "Parking", type: "Recurring", cadence: "Monthly", amount: "$50" },
  ],
};

// ---- CSV import (E3-S2) ----
export const csvSupportedColumns = [
  { col: "name / unit / unit_name", desc: "Unit name or number — REQUIRED" },
  { col: "address", desc: "Street address (optional)" },
  { col: "beds", desc: "Bedroom count (optional)" },
  { col: "baths", desc: "Bathroom count (optional)" },
  { col: "sqft", desc: "Square footage (optional)" },
  { col: "rent", desc: "Monthly rent in dollars (optional)" },
];
export const csvPreview = {
  fileName: "cedar_point_units.csv", total: 18, valid: 15, invalid: 3,
  errors: [
    { row: 4, field: "rent", message: "\"$1,6OO\" is not a valid number (letter O instead of zero)" },
    { row: 9, field: "name", message: "Missing required unit name" },
    { row: 14, field: "beds", message: "\"three\" must be a whole number" },
  ],
};

// ---- Login / MFA (E2-S1) ----
export const loginDemo = { email: "mike@alvarezpg.com" };

// ---- Owner P&L statement detail (E5-S3) ----
export const pnlStatement = {
  period: "July 2026", property: "Donnelly Holdings — all properties",
  income: [
    { label: "Rent collected", amount: "$15,600" },
    { label: "Late fees", amount: "$150" },
    { label: "Other income", amount: "$0" },
  ],
  incomeTotal: "$15,750",
  expenses: [
    { label: "Management fee (10%)", amount: "$1,560" },
    { label: "Maintenance & repairs", amount: "$820" },
    { label: "Reserve contribution", amount: "$1,200" },
  ],
  expenseTotal: "$3,580",
  net: "$12,170",
};

// ---- Tenant privacy / DSR (E11-S4) ----
export const dsrState = {
  export: { status: "available", lastRun: "Jun 2026" },
  requests: [
    { id: "DSR-14", type: "Data export", status: "completed", when: "Jun 3, 2026" },
  ],
};
