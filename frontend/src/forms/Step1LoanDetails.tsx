import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const loanTypes = ["Personal", "Home", "Business"] as const;

const loanPurposes = {
  Personal: [
    "Medical Expenses",
    "Education",
    "Wedding",
    "Home Renovation",
    "Travel",
    "Other",
  ],
  Home: [
    "Home Purchase",
    "Home Construction",
    "Home Renovation",
  ],
  Business: [
    "Business Expansion",
    "Working Capital",
    "Equipment Purchase",
    "Other",
  ],
};

const loanLimits = {
  Personal: {
    maxAmount: 10_00_000,
    minTenure: 12,
    maxTenure: 60,
  },
  Home: {
    maxAmount: 1_00_00_000,
    minTenure: 60,
    maxTenure: 360,
  },
  Business: {
    maxAmount: 50_00_000,
    minTenure: 12,
    maxTenure: 120,
  },
};

const step1Schema = z
  .object({
    loanType: z.enum(loanTypes, {
      error: "Please select a loan type",
    }),

    loanAmount: z
      .number({
        error: "Loan amount is required",
      })
      .min(50_000, "Minimum loan amount is ₹50,000"),

    loanTenure: z
      .number({
        error: "Loan tenure is required",
      }),

    loanPurpose: z
      .string()
      .min(1, "Please select a loan purpose"),

    referralCode: z
      .string()
      .regex(/^[a-zA-Z0-9]{6,10}$/, {
        error:
          "Referral code must contain 6–10 letters or numbers",
      })
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    const limits = loanLimits[data.loanType];

    if (data.loanAmount > limits.maxAmount) {
      ctx.addIssue({
        code: "custom",
        path: ["loanAmount"],
        message: `Maximum loan amount for ${data.loanType} Loan is ₹${limits.maxAmount.toLocaleString("en-IN")}`,
      });
    }

    if (
      data.loanTenure < limits.minTenure ||
      data.loanTenure > limits.maxTenure
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["loanTenure"],
        message: `Tenure must be between ${limits.minTenure} and ${limits.maxTenure} months`,
      });
    }
  });

type Step1FormData = z.infer<typeof step1Schema>;

type Step1LoanDetailsProps = {
  onNext: (data: Step1FormData) => void;
};

function Step1LoanDetails({
  onNext,
}: Step1LoanDetailsProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Step1FormData>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      loanType: undefined,
      loanAmount: undefined,
      loanTenure: undefined,
      loanPurpose: "",
      referralCode: "",
    },
  });

  const selectedLoanType = watch("loanType");

  const availablePurposes = useMemo(() => {
    if (!selectedLoanType) {
      return [];
    }

    return loanPurposes[selectedLoanType];
  }, [selectedLoanType]);

  const tenureOptions = useMemo(() => {
    if (!selectedLoanType) {
      return [];
    }

    const { minTenure, maxTenure } =
      loanLimits[selectedLoanType];

    const options: number[] = [];

    for (
      let month = minTenure;
      month <= maxTenure;
      month += 12
    ) {
      options.push(month);
    }

    if (!options.includes(maxTenure)) {
      options.push(maxTenure);
    }

    return options;
  }, [selectedLoanType]);

  const submitForm = (data: Step1FormData) => {
    onNext(data);
  };

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <h2>Loan Type & Basic Information</h2>

      {/* Loan Type */}
      <fieldset>
        <legend>Loan Type *</legend>

        {loanTypes.map((type) => (
          <label key={type}>
            <input
              type="radio"
              value={type}
              {...register("loanType")}
            />
            {type} Loan
          </label>
        ))}

        {errors.loanType && (
          <p role="alert">
            {errors.loanType.message}
          </p>
        )}
      </fieldset>

      {/* Loan Amount */}
      <div>
        <label htmlFor="loanAmount">
          Loan Amount *
        </label>

        <input
          id="loanAmount"
          type="number"
          min="50000"
          step="1000"
          placeholder="Enter loan amount"
          {...register("loanAmount", {
            valueAsNumber: true,
          })}
        />

        {selectedLoanType && (
          <small>
            Maximum: ₹
            {loanLimits[
              selectedLoanType
            ].maxAmount.toLocaleString("en-IN")}
          </small>
        )}

        {errors.loanAmount && (
          <p role="alert">
            {errors.loanAmount.message}
          </p>
        )}
      </div>

      {/* Loan Tenure */}
      <div>
        <label htmlFor="loanTenure">
          Loan Tenure *
        </label>

        <select
          id="loanTenure"
          {...register("loanTenure", {
            valueAsNumber: true,
          })}
          disabled={!selectedLoanType}
        >
          <option value="">
            Select tenure
          </option>

          {tenureOptions.map((months) => (
            <option key={months} value={months}>
              {months} months
            </option>
          ))}
        </select>

        {errors.loanTenure && (
          <p role="alert">
            {errors.loanTenure.message}
          </p>
        )}
      </div>

      {/* Loan Purpose */}
      <div>
        <label htmlFor="loanPurpose">
          Loan Purpose *
        </label>

        <select
          id="loanPurpose"
          {...register("loanPurpose")}
          disabled={!selectedLoanType}
        >
          <option value="">
            Select purpose
          </option>

          {availablePurposes.map((purpose) => (
            <option key={purpose} value={purpose}>
              {purpose}
            </option>
          ))}
        </select>

        {errors.loanPurpose && (
          <p role="alert">
            {errors.loanPurpose.message}
          </p>
        )}
      </div>

      {/* Referral Code */}
      <div>
        <label htmlFor="referralCode">
          Referral Code
        </label>

        <input
          id="referralCode"
          type="text"
          maxLength={10}
          placeholder="Optional"
          {...register("referralCode")}
        />

        {errors.referralCode && (
          <p role="alert">
            {errors.referralCode.message}
          </p>
        )}
      </div>

      <button type="submit">
        Save & Continue
      </button>
    </form>
  );
}

export default Step1LoanDetails;