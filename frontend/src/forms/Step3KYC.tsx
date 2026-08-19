import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  step3Schema,
  type Step3FormData,
} from "../schemas/step3Schema";

import {
  isValidAadhaar,
  isValidPAN,
} from "../utils/kycValidators";

import { useLoanApplication } from "../context/LoanApplicationContext";

type Step3SubmitData = Step3FormData & {
  panVerified: boolean;
  aadhaarVerified: boolean;
};

type Step3KYCProps = {
  onNext: (data: Step3SubmitData) => void;
  onBack: () => void;
};

function Step3KYC({
  onNext,
  onBack,
}: Step3KYCProps) {
  const { applicationData } =
    useLoanApplication();

  const [panVerified, setPanVerified] =
    useState(false);

  const [aadhaarVerified, setAadhaarVerified] =
    useState(false);

  const [panVerifying, setPanVerifying] =
    useState(false);

  const [aadhaarVerifying, setAadhaarVerifying] =
    useState(false);

  const [panVerificationError, setPanVerificationError] =
    useState("");

  const [
    aadhaarVerificationError,
    setAadhaarVerificationError,
  ] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors },
  } = useForm<Step3FormData>({
    resolver: zodResolver(step3Schema),

    defaultValues: {
      panNumber: "",
      aadhaarNumber: "",
      aadhaarConsent: false,
      voterId: "",
      passport: "",
    },
  });

  const panNumber = watch("panNumber");
  const aadhaarNumber = watch("aadhaarNumber");

  const loanType =
    applicationData.step1?.loanType;

  const loanAmount =
    applicationData.step1?.loanAmount ?? 0;

  /*
   * Passport is shown only when:
   *
   * Loan Type = Home
   * AND
   * Loan Amount > ₹50,00,000
   */
  const showPassport =
    loanType === "Home" &&
    loanAmount > 5_000_000;

  const verifyPAN = async () => {
    const pan = getValues("panNumber")
      .trim()
      .toUpperCase();

    setPanVerified(false);
    setPanVerificationError("");

    if (!isValidPAN(pan)) {
      setPanVerificationError(
        "Enter a valid PAN before verification."
      );
      return;
    }

    setPanVerifying(true);

    await new Promise((resolve) => {
      setTimeout(resolve, 1500);
    });

    setPanVerifying(false);
    setPanVerified(true);
  };

  const verifyAadhaar = async () => {
    const aadhaar =
      getValues("aadhaarNumber").trim();

    setAadhaarVerified(false);
    setAadhaarVerificationError("");

    if (!isValidAadhaar(aadhaar)) {
      setAadhaarVerificationError(
        "Enter a valid Aadhaar number before verification."
      );
      return;
    }

    setAadhaarVerifying(true);

    await new Promise((resolve) => {
      setTimeout(resolve, 1500);
    });

    setAadhaarVerifying(false);
    setAadhaarVerified(true);
  };

  const submitForm = (
    data: Step3FormData
  ) => {
    if (
      !panVerified ||
      !aadhaarVerified
    ) {
      return;
    }

    onNext({
      ...data,

      panNumber: data.panNumber
        .trim()
        .toUpperCase(),

      panVerified: true,
      aadhaarVerified: true,
    });
  };

  const maskedAadhaar =
    aadhaarNumber.length > 4
      ? `********${aadhaarNumber.slice(-4)}`
      : "";

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
    >
      <h2>Identity Verification (KYC)</h2>

      {/* ================= PAN ================= */}

      <div>
        <label htmlFor="panNumber">
          PAN Number *
        </label>

        <br />

        <input
          id="panNumber"
          type="text"
          maxLength={10}
          autoComplete="off"
          {...register("panNumber", {
            onChange: () => {
              setPanVerified(false);
              setPanVerificationError("");
            },
          })}
        />

        {" "}

        <button
          type="button"
          onClick={verifyPAN}
          disabled={
            panVerifying ||
            panNumber.length === 0
          }
        >
          {panVerifying
            ? "Verifying..."
            : "Verify PAN"}
        </button>

        {panVerified && (
          <span role="status">
            {" "}
            ✓ PAN Verified
          </span>
        )}

        {errors.panNumber && (
          <p role="alert">
            {errors.panNumber.message}
          </p>
        )}

        {panVerificationError && (
          <p role="alert">
            {panVerificationError}
          </p>
        )}
      </div>

      <br />

      {/* ================ AADHAAR ================ */}

      <div>
        <label htmlFor="aadhaarNumber">
          Aadhaar Number *
        </label>

        <br />

        <input
          id="aadhaarNumber"
          type="text"
          inputMode="numeric"
          maxLength={12}
          autoComplete="off"
          {...register("aadhaarNumber", {
            onChange: () => {
              setAadhaarVerified(false);
              setAadhaarVerificationError("");
            },
          })}
        />

        {maskedAadhaar && (
          <div>
            <small>
              Masked Aadhaar: {maskedAadhaar}
            </small>
          </div>
        )}

        <button
          type="button"
          onClick={verifyAadhaar}
          disabled={
            aadhaarVerifying ||
            aadhaarNumber.length === 0
          }
        >
          {aadhaarVerifying
            ? "Verifying..."
            : "Verify Aadhaar"}
        </button>

        {aadhaarVerified && (
          <span role="status">
            {" "}
            ✓ Aadhaar Verified
          </span>
        )}

        {errors.aadhaarNumber && (
          <p role="alert">
            {errors.aadhaarNumber.message}
          </p>
        )}

        {aadhaarVerificationError && (
          <p role="alert">
            {aadhaarVerificationError}
          </p>
        )}
      </div>

      <br />

      {/* ================ CONSENT ================ */}

      <fieldset>
        <legend>
          Aadhaar Consent *
        </legend>

        <label>
          <input
            type="checkbox"
            {...register("aadhaarConsent")}
          />

          {" "}
          I consent to Aadhaar-based identity
          verification for this loan application.
        </label>

        {errors.aadhaarConsent && (
          <p role="alert">
            {errors.aadhaarConsent.message}
          </p>
        )}
      </fieldset>

      <br />

      {/* ================= VOTER ID ================= */}

      <div>
        <label htmlFor="voterId">
          Voter ID (Optional)
        </label>

        <br />

        <input
          id="voterId"
          type="text"
          maxLength={10}
          {...register("voterId")}
        />

        {errors.voterId && (
          <p role="alert">
            {errors.voterId.message}
          </p>
        )}
      </div>

      <br />

      {/* ================= PASSPORT ================= */}

      {showPassport && (
        <div>
          <label htmlFor="passport">
            Passport (Optional)
          </label>

          <br />

          <input
            id="passport"
            type="text"
            maxLength={8}
            {...register("passport")}
          />

          <div>
            <small>
              Format: 1 letter followed by 7
              digits
            </small>
          </div>

          {errors.passport && (
            <p role="alert">
              {errors.passport.message}
            </p>
          )}
        </div>
      )}

      <br />

      {/* ================= BUTTONS ================= */}

      <div>
        <button
          type="button"
          onClick={onBack}
        >
          Back
        </button>

        {" "}

        <button
          type="submit"
          disabled={
            !panVerified ||
            !aadhaarVerified ||
            panVerifying ||
            aadhaarVerifying
          }
        >
          Save & Continue
        </button>
      </div>
    </form>
  );
}

export default Step3KYC;