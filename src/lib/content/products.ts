import type { ProductStatus } from "@/components/ui/StatusMark";

/**
 * The product facts more than one page states, from
 * .claude/knowledge/hrms.md and the founder statement in docs/product/copy.md §0.
 * One place, so a status can't be "in development" here and "planned" there.
 */

export type HrStage = {
  stage: string;
  does: string;
  /** India compliance designed into this stage. */
  compliance: readonly string[];
};

export const HR_STAGES: readonly HrStage[] = [
  {
    stage: "Attract",
    does: "Job posts, applications and interviews.",
    compliance: [],
  },
  {
    stage: "Hire",
    does: "Offer letters, Aadhaar e-KYC and digital onboarding.",
    compliance: ["PF Form 11", "ESI registration"],
  },
  {
    stage: "Manage",
    does: "Attendance, shifts and leave.",
    compliance: ["Factories Act", "Shops Act"],
  },
  {
    stage: "Pay",
    does: "Salaries calculated, deductions made, challans prepared.",
    compliance: ["PF", "ESI", "PT", "LWF", "TDS"],
  },
  {
    stage: "Develop",
    does: "Goals, feedback and training.",
    compliance: [],
  },
  {
    stage: "Retain",
    does: "Who might leave, and how pay compares.",
    compliance: [],
  },
  {
    stage: "Exit",
    does: "Clearance, final settlement and the experience letter.",
    compliance: ["PF withdrawal", "Gratuity"],
  },
];

export type Suite = {
  id: string;
  name: string;
  area: string;
  what: string;
  /** What it is meant to share with the rest through the Company Brain. */
  shares: string;
  status: ProductStatus;
};

/** HR first, CRM next (founder decision, 2026-12-29), then the rest. */
export const SUITES: readonly Suite[] = [
  {
    id: "hrms",
    name: "HR & Payroll",
    area: "People",
    what: "From the first job post to the final settlement, with Indian compliance designed in from the start.",
    shares:
      "Who works here, what they do, who they report to and what they cost. Everything else needs to know that first.",
    status: "building",
  },
  {
    id: "crm",
    name: "CRM",
    area: "Customers",
    what: "Built around WhatsApp, where your customers already are, and aware of what each one has been billed.",
    shares:
      "Who owns which customer. When a salesperson leaves, their accounts don’t leave with them.",
    status: "planned",
  },
  {
    id: "books",
    name: "Books",
    area: "Finance",
    what: "Accounts that start from GST instead of bolting it on.",
    shares:
      "Salaries, PF and incentives reach the books when they are approved, not when someone exports them.",
    status: "planned",
  },
  {
    id: "cx",
    name: "Support",
    area: "Service",
    what: "The ticket, the contract and the invoice on one screen.",
    shares: "Whoever answers can see who sold it, and what was promised.",
    status: "planned",
  },
  {
    id: "workspace",
    name: "Workspace",
    area: "Everyday work",
    what: "Mail and chat that know which customer or colleague you mean.",
    shares:
      "A joiner gets an account on day one. A leaver loses it on the last.",
    status: "planned",
  },
  {
    id: "it-ops",
    name: "IT",
    area: "Devices and access",
    what: "Who has which laptop, and who can open what.",
    shares: "The laptop list and the employee list stop being two lists.",
    status: "planned",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    area: "Answers",
    what: "Reports and automation that read the same records as everyone else.",
    shares: "A question about people, money or customers gets one answer.",
    status: "planned",
  },
  {
    id: "governance",
    name: "Governance",
    area: "Compliance",
    what: "E-invoicing, audit trails and consent under the DPDP Act.",
    shares: "Every approval, in every department, kept with its reason.",
    status: "planned",
  },
];
