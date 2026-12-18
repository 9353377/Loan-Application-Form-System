import { z } from "zod";

const addressSchema = z.object({
  addressLine1: z
    .string()
    .trim()
    .min(5, "Address Line 1 is required")
    .max(200, "Address Line 1 must not exceed 200 characters"),

  addressLine2: z
    .string()
    .trim()
    .max(200, "Address Line 2 must not exceed 200 characters")
    .optional()
    .or(z.literal("")),

  pinCode: z
    .string()
    .trim()
    .regex(
      /^\d{6}$/,
      "PIN Code must be exactly 6 digits"
    ),

  city: z
    .string()
    .trim()
    .min(1, "City is required"),

  state: z
    .string()
    .trim()
    .min(1, "State is required"),
});

export const step5Schema = z
  .object({
    employmentType: z.enum([
      "Salaried",
      "Self-Employed",
      "Business Owner",
    ]),

    /* ================= SALARIED ================= */

    companyName: z
      .string()
      .trim()
      .max(
        150,
        "Company Name must not exceed 150 characters"
      )
      .optional()
      .or(z.literal("")),

    designation: z
      .string()
      .trim()
      .max(
        100,
        "Designation must not exceed 100 characters"
      )
      .optional()
      .or(z.literal("")),

    monthlyNetSalary: z
      .number()
      .finite()
      .optional(),

    /* ================= COMMON ================= */

    yearsOfExperience: z
      .number()
      .finite()
      .min(
        0,
        "Years of Experience cannot be negative"
      )
      .max(
        50,
        "Years of Experience cannot exceed 50"
      ),

    /* ================= SELF-EMPLOYED / BUSINESS OWNER ================= */

    businessName: z
      .string()
      .trim()
      .max(
        150,
        "Business Name must not exceed 150 characters"
      )
      .optional()
      .or(z.literal("")),

    businessType: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    annualTurnover: z
      .number()
      .finite()
      .optional(),

    yearsInBusiness: z
      .number()
      .finite()
      .optional(),

    /* ================= SELF-EMPLOYED ================= */

    monthlyIncome: z
      .number()
      .finite()
      .optional(),

    /* ================= BUSINESS OWNER ================= */

    gstNumber: z
      .string()
      .trim()
      .toUpperCase()
      .optional()
      .or(z.literal("")),

    /* ================= BUSINESS ADDRESS ================= */

    businessAddress: addressSchema,
  })
  .superRefine((data, ctx) => {
    /* ==================================================
       SALARIED
       ================================================== */

    if (data.employmentType === "Salaried") {
      if (!data.companyName) {
        ctx.addIssue({
          code: "custom",
          path: ["companyName"],
          message:
            "Company Name is required for Salaried applicants",
        });
      }

      if (!data.designation) {
        ctx.addIssue({
          code: "custom",
          path: ["designation"],
          message:
            "Designation is required for Salaried applicants",
        });
      }

      if (
        data.monthlyNetSalary === undefined ||
        Number.isNaN(data.monthlyNetSalary)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["monthlyNetSalary"],
          message:
            "Monthly Net Salary is required",
        });
      } else if (
        data.monthlyNetSalary < 15000
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["monthlyNetSalary"],
          message:
            "Monthly Net Salary must be at least ₹15,000",
        });
      }
    }

    /* ==================================================
       SELF-EMPLOYED / BUSINESS OWNER
       ================================================== */

    if (
      data.employmentType ===
        "Self-Employed" ||
      data.employmentType ===
        "Business Owner"
    ) {
      if (!data.businessName) {
        ctx.addIssue({
          code: "custom",
          path: ["businessName"],
          message:
            "Business Name is required",
        });
      }

      if (!data.businessType) {
        ctx.addIssue({
          code: "custom",
          path: ["businessType"],
          message:
            "Business Type is required",
        });
      }

      if (
        data.annualTurnover ===
          undefined ||
        Number.isNaN(data.annualTurnover)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["annualTurnover"],
          message:
            "Annual Turnover is required",
        });
      } else if (
        data.annualTurnover < 300000
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["annualTurnover"],
          message:
            "Annual Turnover must be at least ₹3,00,000",
        });
      }

      if (
        data.yearsInBusiness ===
          undefined ||
        Number.isNaN(data.yearsInBusiness)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["yearsInBusiness"],
          message:
            "Years in Business is required",
        });
      } else if (
        data.yearsInBusiness < 2
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["yearsInBusiness"],
          message:
            "Years in Business must be at least 2",
        });
      }
    }

    /* ==================================================
       SELF-EMPLOYED ONLY
       ================================================== */

    if (
      data.employmentType ===
      "Self-Employed"
    ) {
      if (
        data.monthlyIncome ===
          undefined ||
        Number.isNaN(data.monthlyIncome)
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["monthlyIncome"],
          message:
            "Monthly Income is required",
        });
      }
    }

    /* ==================================================
       BUSINESS OWNER ONLY
       ================================================== */

    if (
      data.employmentType ===
      "Business Owner"
    ) {
      if (!data.gstNumber) {
        ctx.addIssue({
          code: "custom",
          path: ["gstNumber"],
          message:
            "GST Number is required for Business Owners",
        });
      } else if (
        !/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(
          data.gstNumber
        )
      ) {
        ctx.addIssue({
          code: "custom",
          path: ["gstNumber"],
          message:
            "Enter a valid 15-character GST Number",
        });
      }
    }
  });

export type Step5FormData =
  z.infer<typeof step5Schema>;