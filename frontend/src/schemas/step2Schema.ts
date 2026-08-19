import { z } from "zod";

const nameSchema = z
  .string()
  .trim()
  .min(2, "Must contain at least 2 characters")
  .max(100, "Must not exceed 100 characters")
  .regex(
    /^[A-Za-z. ]+$/,
    "Only letters, spaces and periods are allowed"
  );

const calculateAge = (dateOfBirth: string): number => {
  const today = new Date();
  const birthDate = new Date(dateOfBirth);

  let age = today.getFullYear() - birthDate.getFullYear();

  const monthDifference =
    today.getMonth() - birthDate.getMonth();

  if (
    monthDifference < 0 ||
    (monthDifference === 0 &&
      today.getDate() < birthDate.getDate())
  ) {
    age--;
  }

  return age;
};

export const step2Schema = z
  .object({
    fullName: nameSchema,

    dateOfBirth: z
      .string()
      .min(1, "Date of birth is required"),

    gender: z.enum(["Male", "Female", "Other"], {
      error: "Please select your gender",
    }),

    maritalStatus: z
      .string()
      .min(1, "Please select your marital status"),

    fatherName: nameSchema,

    motherName: nameSchema,

    email: z
      .string()
      .trim()
      .email("Please enter a valid email address"),

    mobileNumber: z
      .string()
      .regex(
        /^[6-9][0-9]{9}$/,
        "Mobile number must contain 10 digits and start with 6–9"
      ),

    alternateMobile: z
      .string()
      .regex(
        /^[6-9][0-9]{9}$/,
        "Alternate mobile must contain 10 digits and start with 6–9"
      )
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const age = calculateAge(data.dateOfBirth);

    if (age < 21 || age > 65) {
      ctx.addIssue({
        code: "custom",
        path: ["dateOfBirth"],
        message: "Applicant age must be between 21 and 65 years",
      });
    }

    if (
      data.alternateMobile &&
      data.alternateMobile === data.mobileNumber
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["alternateMobile"],
        message:
          "Alternate mobile number must be different from primary mobile number",
      });
    }
  });

export type Step2FormData = z.infer<typeof step2Schema>;