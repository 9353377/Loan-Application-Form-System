import { z } from "zod";

export const step6Schema = z
  .object({
    applicantType: z.enum([
      "None",
      "Co-Applicant",
      "Guarantor",
    ]),

    fullName: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    dateOfBirth: z
      .string()
      .optional()
      .or(z.literal("")),

    relationship: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    mobileNumber: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    email: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    panNumber: z
      .string()
      .trim()
      .toUpperCase()
      .optional()
      .or(z.literal("")),

    aadhaarNumber: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),

    monthlyIncome: z
      .number()
      .finite()
      .optional(),

    occupation: z
      .string()
      .trim()
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    // No co-applicant / guarantor
    if (data.applicantType === "None") {
      return;
    }

    // Full name
    if (!data.fullName) {
      ctx.addIssue({
        code: "custom",
        path: ["fullName"],
        message: "Full Name is required",
      });
    }

    // Date of birth
    if (!data.dateOfBirth) {
      ctx.addIssue({
        code: "custom",
        path: ["dateOfBirth"],
        message: "Date of Birth is required",
      });
    }

    // Relationship
    if (!data.relationship) {
      ctx.addIssue({
        code: "custom",
        path: ["relationship"],
        message: "Relationship is required",
      });
    }

    // Mobile number
    if (!data.mobileNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["mobileNumber"],
        message: "Mobile Number is required",
      });
    } else if (
      !/^[6-9]\d{9}$/.test(data.mobileNumber)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["mobileNumber"],
        message:
          "Enter a valid 10-digit mobile number",
      });
    }

    // Email
    if (!data.email) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Email is required",
      });
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        data.email
      )
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Enter a valid email address",
      });
    }

    // PAN
    if (!data.panNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["panNumber"],
        message: "PAN Number is required",
      });
    } else if (
      !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(
        data.panNumber
      )
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["panNumber"],
        message:
          "Enter a valid 10-character PAN",
      });
    }

    // Aadhaar
    if (!data.aadhaarNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["aadhaarNumber"],
        message:
          "Aadhaar Number is required",
      });
    } else if (
      !/^\d{12}$/.test(
        data.aadhaarNumber
      )
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["aadhaarNumber"],
        message:
          "Aadhaar Number must be 12 digits",
      });
    }

    // Monthly income
    if (
      data.monthlyIncome === undefined ||
      Number.isNaN(data.monthlyIncome)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["monthlyIncome"],
        message:
          "Monthly Income is required",
      });
    } else if (data.monthlyIncome <= 0) {
      ctx.addIssue({
        code: "custom",
        path: ["monthlyIncome"],
        message:
          "Monthly Income must be greater than 0",
      });
    }

    // Occupation
    if (!data.occupation) {
      ctx.addIssue({
        code: "custom",
        path: ["occupation"],
        message: "Occupation is required",
      });
    }
  });

export type Step6FormData =
  z.infer<typeof step6Schema>;