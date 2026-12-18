import { z } from "zod";

const addressLineSchema = z
  .string()
  .trim()
  .min(5, "Address must be at least 5 characters")
  .max(200, "Address cannot exceed 200 characters");

const optionalAddressLineSchema = z
  .string()
  .trim()
  .max(200, "Address cannot exceed 200 characters");

const pinCodeSchema = z
  .string()
  .trim()
  .regex(
    /^\d{6}$/,
    "PIN Code must contain exactly 6 digits"
  );

const citySchema = z
  .string()
  .trim()
  .min(2, "City is required");

const stateSchema = z
  .string()
  .trim()
  .min(2, "State is required");

const residenceTypeSchema = z.enum([
  "Owned",
  "Rented",
  "Company",
  "Family",
]);

const currentAddressSchema = z.object({
  currentAddressLine1: addressLineSchema,

  currentAddressLine2:
    optionalAddressLineSchema,

  currentPinCode: pinCodeSchema,

  currentCity: citySchema,

  currentState: stateSchema,

  residenceType: residenceTypeSchema,

  rentAmount: z
    .number()
    .nonnegative(
      "Rent amount cannot be negative"
    )
    .optional(),

  yearsAtCurrentAddress: z
    .number()
    .min(0, "Years cannot be negative")
    .max(50, "Years cannot exceed 50"),
});

const permanentAddressSchema = z.object({
  permanentAddressLine1:
    addressLineSchema,

  permanentAddressLine2:
    optionalAddressLineSchema,

  permanentPinCode: pinCodeSchema,

  permanentCity: citySchema,

  permanentState: stateSchema,
});

const previousAddressSchema = z.object({
  previousAddressLine1:
    addressLineSchema,

  previousAddressLine2:
    optionalAddressLineSchema,

  previousPinCode: pinCodeSchema,

  previousCity: citySchema,

  previousState: stateSchema,
});

export const step4Schema = currentAddressSchema
  .extend({
    sameAsPermanentAddress: z.boolean(),

    previousAddress: z
      .object({
        previousAddressLine1: z.string(),
        previousAddressLine2: z.string(),
        previousPinCode: z.string(),
        previousCity: z.string(),
        previousState: z.string(),
      })
      .optional(),

    permanentAddress:
      permanentAddressSchema.optional(),
  })
  .superRefine((data, ctx) => {
    // -----------------------------------------
    // Rent amount
    // -----------------------------------------

    if (
      data.residenceType === "Rented"
    ) {
      if (
        data.rentAmount === undefined ||
        data.rentAmount <= 0
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["rentAmount"],
          message:
            "Rent amount is required when residence type is Rented",
        });
      }
    }

    // -----------------------------------------
    // Previous address
    // Required when years < 1
    // -----------------------------------------

    if (
      data.yearsAtCurrentAddress < 1
    ) {
      if (!data.previousAddress) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["previousAddress"],
          message:
            "Previous address is required when you have lived at the current address for less than 1 year",
        });

        return;
      }

      const result =
        previousAddressSchema.safeParse(
          data.previousAddress
        );

      if (!result.success) {
        result.error.issues.forEach(
          (issue) => {
            ctx.addIssue({
              ...issue,
              path: [
                "previousAddress",
                ...issue.path,
              ],
            });
          }
        );
      }
    }

    // -----------------------------------------
    // Permanent address
    // Required when NOT same as current
    // -----------------------------------------

    if (!data.sameAsPermanentAddress) {
      if (!data.permanentAddress) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["permanentAddress"],
          message:
            "Permanent address is required",
        });

        return;
      }

      const result =
        permanentAddressSchema.safeParse(
          data.permanentAddress
        );

      if (!result.success) {
        result.error.issues.forEach(
          (issue) => {
            ctx.addIssue({
              ...issue,
              path: [
                "permanentAddress",
                ...issue.path,
              ],
            });
          }
        );
      }
    }
  });

export type Step4FormData =
  z.infer<typeof step4Schema>;