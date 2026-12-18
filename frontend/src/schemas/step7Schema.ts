import { z } from "zod";

export const documentSchema = z.object({
  name: z.string().min(1, "File name is required"),
  type: z.string().min(1, "File type is required"),
  url: z.string().min(1, "File data is required"),
});

export const step7Schema = z
  .object({
    salarySlip: documentSchema.nullable(),
    bankStatement: documentSchema.nullable(),
    addressProof: documentSchema.nullable(),
    incomeProof: documentSchema.nullable(),
    additionalDocument: documentSchema.nullable(),
  })
  .superRefine((data, ctx) => {
    const requiredDocuments = [
      ["salarySlip", "Salary Slip"],
      ["bankStatement", "Bank Statement"],
      ["addressProof", "Address Proof"],
      ["incomeProof", "Income Proof"],
    ] as const;

    for (const [field, label] of requiredDocuments) {
      if (!data[field]) {
        ctx.addIssue({
          code: "custom",
          path: [field],
          message: `${label} is required`,
        });
      }
    }
  });

export type Step7FormData = z.infer<
  typeof step7Schema
>;