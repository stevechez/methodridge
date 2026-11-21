export const site = {
  name: "Methodridge",
  domain: "https://methodridge.co",
  email: "hello@methodridge.co",
  emailConfigured: false,
  tagline: "Helping Small Businesses Work Smarter.",
  copyrightYear: 2026,
} as const;

export const services = [
  {
    number: "01",
    icon: "sheets",
    title: "Spreadsheets & business data",
    description:
      "Turn disorganized information into accurate, useful spreadsheets and reports.",
    deliverables: ["Spreadsheet cleanup", "Business trackers", "Reports & dashboards"],
  },
  {
    number: "02",
    icon: "documents",
    title: "Documents & business materials",
    description:
      "Get polished, consistent business documents without the administrative burden.",
    deliverables: ["Proposals & reports", "Reusable templates", "PDF organization"],
  },
  {
    number: "03",
    icon: "workflow",
    title: "Project & workflow organization",
    description:
      "Bring clarity to responsibilities, deadlines, and the work that moves you forward.",
    deliverables: ["Project trackers", "Workflow documentation", "Status reporting"],
  },
  {
    number: "04",
    icon: "support",
    title: "Technical support & automation",
    description:
      "Make the everyday tools you already use work better, together.",
    deliverables: ["Software troubleshooting", "Simple automations", "Process improvements"],
  },
] as const;

export const pricing = [
  { name: "Spreadsheet cleanup", price: "$125", note: "starting at" },
  { name: "Business document creation", price: "$95", note: "starting at" },
  { name: "Project tracker setup", price: "$175", note: "starting at" },
  { name: "Basic workflow automation", price: "$250", note: "starting at" },
  { name: "Monthly business support", price: "$400", note: "per month · up to 8 hours" },
] as const;
