export const site = {
  name: "Methodridge",
  domain: "",
  email: "hello@methodridge.co",
  emailConfigured: false,
  tagline: "Helping Small Businesses Work Smarter.",
  copyrightYear: 2026,
} as const;

export const services = [
  {
    number: "01",
    icon: "sheets",
    title: "Spreadsheets & Data",
    description: "Clean, organize and turn your data into useful, easy-to-maintain tools.",
    accent: "blue",
    deliverables: ["Spreadsheet cleanup", "Business trackers", "Reports & dashboards"],
  },
  {
    number: "02",
    icon: "documents",
    title: "Documents & Reports",
    description: "Professional, consistent and business-ready documents, proposals and reports.",
    accent: "coral",
    deliverables: ["Proposals & reports", "Reusable templates", "PDF organization"],
  },
  {
    number: "03",
    icon: "workflow",
    title: "Project Organization",
    description: "Keep work, people and deadlines aligned with simple, practical systems.",
    accent: "amber",
    deliverables: ["Project trackers", "Workflow documentation", "Status reporting"],
  },
  {
    number: "04",
    icon: "support",
    title: "Workflow Automation",
    description: "Eliminate repetitive tasks and save time with lightweight automation.",
    accent: "teal",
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
