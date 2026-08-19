import { z } from "zod";
import {
  isValidAadhaar,
  isValidPAN,
  isValidPassport,
  isValidVoterId,
} from "../utils/kycValidators";

export const step3Schema = z.object({
  panNumber: z
    .string()
    .trim()
    .toUpperCase()
    .min(1, "PAN number is required")
    .refine(isValidPAN, {
      message: "Enter a valid PAN number",
    }),

  aadhaarNumber: z
    .string()
    .trim()
    .min(1, "Aadhaar number is required")
    .refine(isValidAadhaar, {
      message: "Enter a valid 12-digit Aadhaar number",
    }),

  aadhaarConsent: z
    .boolean()
    .refine((value) => value === true, {
      message: "Aadhaar consent is required",
    }),

  voterId: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" || isValidVoterId(value),
      {
        message:
          "Voter ID must contain 3 letters followed by 7 digits",
      }
    ),

  passport: z
    .string()
    .trim()
    .refine(
      (value) =>
        value === "" || isValidPassport(value),
      {
        message:
          "Passport must contain 1 letter followed by 7 digits",
      }
    ),
});

export type Step3FormData =
  z.infer<typeof step3Schema>;