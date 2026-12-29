/**
 * The sample company behind every record on the site. One place, so the same
 * person never joins on two different dates (except in `RetypedPapers`, where
 * that is the point).
 *
 * All of it is invented and every place it is shown says so. The arithmetic is
 * real: basic is half of gross, PF is 12% of basic from each side, GST is 18%.
 * 1 March 2027 is a Monday.
 */

export type SheetKind = "letter" | "form" | "payslip" | "ledger" | "brain";

/** Text in a letter; `mark` is a fact the event set or changed. */
export type Run = string | { mark: string };

export type SheetField = {
  label: string;
  value: string;
  /** Set or changed by the event being shown. */
  changed?: boolean;
  /** Render one character per box, as Indian statutory forms do. */
  boxed?: boolean;
};

export type SheetData = {
  kind: SheetKind;
  title: string;
  /** Small reference in the top-right corner, e.g. "Form 11". */
  reference?: string;
  body?: readonly Run[];
  fields?: readonly SheetField[];
};

export type CompanyEvent = {
  id: string;
  label: string;
  sheets: readonly SheetData[];
  /** Whether every record in the example belongs to HR and payroll. */
  includesPlanned: boolean;
};

export const COMPANY_EVENTS: readonly CompanyEvent[] = [
  {
    id: "joins",
    label: "Someone joins",
    includesPlanned: false,
    sheets: [
      {
        kind: "letter",
        title: "Offer letter",
        reference: "Signed",
        body: [
          "Dear ",
          { mark: "Asha Rao" },
          ", you join us on ",
          { mark: "1 March 2027" },
          " at ",
          { mark: "₹60,000" },
          " a month.",
        ],
      },
      {
        kind: "form",
        title: "PF declaration",
        reference: "Form 11",
        fields: [
          { label: "Member", value: "ASHA RAO", changed: true, boxed: true },
          { label: "Joined", value: "01032027", changed: true, boxed: true },
        ],
      },
      {
        kind: "payslip",
        title: "Payroll",
        reference: "March",
        fields: [
          { label: "Basic", value: "₹30,000", changed: true },
          { label: "PF, 12% of basic", value: "₹3,600", changed: true },
        ],
      },
      {
        kind: "ledger",
        title: "Books",
        reference: "March",
        fields: [
          { label: "Salaries", value: "₹60,000", changed: true },
          { label: "PF, employer share", value: "₹3,600", changed: true },
        ],
      },
      {
        kind: "brain",
        title: "Company Brain",
        body: [
          "Payroll rose in March because ",
          { mark: "Asha joined" },
          ". R. Menon approved it.",
        ],
      },
    ],
  },
  {
    id: "raise",
    label: "Someone gets a raise",
    includesPlanned: false,
    sheets: [
      {
        kind: "letter",
        title: "Salary revision",
        reference: "Signed",
        body: [
          "Dear Asha Rao, from ",
          { mark: "1 October 2027" },
          " your pay is ",
          { mark: "₹66,000" },
          " a month.",
        ],
      },
      {
        kind: "form",
        title: "Approval",
        reference: "HR",
        fields: [
          { label: "Asked by", value: "R MENON", boxed: true },
          { label: "Approved", value: "28092027", changed: true, boxed: true },
        ],
      },
      {
        kind: "payslip",
        title: "Payroll",
        reference: "October",
        fields: [
          { label: "Basic", value: "₹33,000", changed: true },
          { label: "PF, 12% of basic", value: "₹3,960", changed: true },
        ],
      },
      {
        kind: "ledger",
        title: "Books",
        reference: "October",
        fields: [
          { label: "Salaries", value: "₹66,000", changed: true },
          { label: "PF, employer share", value: "₹3,960", changed: true },
        ],
      },
      {
        kind: "brain",
        title: "Company Brain",
        body: [
          "Asha’s pay went ",
          { mark: "up 10%" },
          " in October, after her mid-year review.",
        ],
      },
    ],
  },
  {
    id: "leaves",
    label: "Someone leaves",
    includesPlanned: false,
    sheets: [
      {
        kind: "letter",
        title: "Resignation",
        reference: "Accepted",
        body: [
          "Dear R. Menon, my last day will be ",
          { mark: "31 December 2027" },
          ". Asha Rao",
        ],
      },
      {
        kind: "form",
        title: "PF exit",
        reference: "Member",
        fields: [
          { label: "Member", value: "ASHA RAO", boxed: true },
          { label: "Left", value: "31122027", changed: true, boxed: true },
        ],
      },
      {
        kind: "payslip",
        title: "Final settlement",
        reference: "December",
        fields: [
          { label: "Unused leave", value: "6 days, paid", changed: true },
          { label: "Laptop", value: "Returned", changed: true },
        ],
      },
      {
        kind: "ledger",
        title: "Books",
        reference: "January",
        fields: [
          { label: "Salaries", value: "₹0", changed: true },
          { label: "PF, employer share", value: "₹0", changed: true },
        ],
      },
      {
        kind: "brain",
        title: "Company Brain",
        body: [
          "Asha has left. ",
          { mark: "What she decided, and why," },
          " stays with the company.",
        ],
      },
    ],
  },
  {
    id: "signs",
    label: "A customer signs",
    includesPlanned: true,
    sheets: [
      {
        kind: "letter",
        title: "Sales order",
        reference: "Signed",
        body: [
          { mark: "Neem Street Foods" },
          " orders for ",
          { mark: "₹4,80,000" },
          ". Sold by Asha Rao.",
        ],
      },
      {
        kind: "form",
        title: "Customer record",
        reference: "CRM",
        fields: [
          { label: "Stage", value: "WON", changed: true, boxed: true },
          { label: "Owner", value: "ASHA RAO", boxed: true },
        ],
      },
      {
        kind: "ledger",
        title: "Invoice",
        reference: "Books",
        fields: [
          { label: "Order value", value: "₹4,80,000", changed: true },
          { label: "GST, 18%", value: "₹86,400", changed: true },
        ],
      },
      {
        kind: "payslip",
        title: "Payroll",
        reference: "Next month",
        fields: [
          { label: "Asha’s incentive, 2%", value: "₹9,600", changed: true },
        ],
      },
      {
        kind: "brain",
        title: "Company Brain",
        body: [
          "Asha’s pay is higher because ",
          { mark: "Neem Street Foods signed" },
          ".",
        ],
      },
    ],
  },
];
