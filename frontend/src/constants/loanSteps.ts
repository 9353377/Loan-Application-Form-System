import type { LoanStep } from "../types/loan";

export const LOAN_STEPS: LoanStep[] = [
  {
    id: 1,
    title: "Personal Information",
    description: "Tell us about yourself",
  },
  {
    id: 2,
    title: "Employment",
    description: "Tell us about your employment",
  },
  {
    id: 3,
    title: "Income",
    description: "Provide your income details",
  },
  {
    id: 4,
    title: "Loan Details",
    description: "Tell us about the loan you need",
  },
  {
    id: 5,
    title: "Documents",
    description: "Upload required documents",
  },
  {
    id: 6,
    title: "Verification",
    description: "Verify your information",
  },
  {
    id: 7,
    title: "Review",
    description: "Review your application",
  },
  {
    id: 8,
    title: "Submit",
    description: "Submit your application",
  },
];