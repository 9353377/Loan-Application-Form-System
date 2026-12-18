import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  step6Schema,
  type Step6FormData,
} from "../schemas/step6Schema";

type Step6CoApplicantProps = {
  onBack: () => void;
  onNext: (data: Step6FormData) => void;
};

function Step6CoApplicant({
  onBack,
  onNext,
}: Step6CoApplicantProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Step6FormData>({
    resolver: zodResolver(step6Schema),

    defaultValues: {
      applicantType: "None",
      fullName: "",
      dateOfBirth: "",
      relationship: "",
      mobileNumber: "",
      email: "",
      panNumber: "",
      aadhaarNumber: "",
      monthlyIncome: undefined,
      occupation: "",
    },
  });

  const applicantType =
    watch("applicantType");

  const submitForm = (
    data: Step6FormData
  ) => {
    onNext(data);
  };

  const hasAdditionalApplicant =
    applicantType !== "None";

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <h2>Co-Applicant / Guarantor</h2>

      <div>
        <label htmlFor="applicantType">
          Select Applicant Type *
        </label>

        <br />

        <select
          id="applicantType"
          {...register("applicantType")}
        >
          <option value="None">
            No Co-Applicant / Guarantor
          </option>

          <option value="Co-Applicant">
            Co-Applicant
          </option>

          <option value="Guarantor">
            Guarantor
          </option>
        </select>

        {errors.applicantType && (
          <p role="alert">
            {errors.applicantType.message}
          </p>
        )}
      </div>

      <br />

      {hasAdditionalApplicant && (
        <>
          <fieldset>
            <legend>
              Applicant Details
            </legend>

            {/* FULL NAME */}

            <div>
              <label htmlFor="fullName">
                Full Name *
              </label>

              <br />

              <input
                id="fullName"
                type="text"
                {...register("fullName")}
              />

              {errors.fullName && (
                <p role="alert">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <br />

            {/* DATE OF BIRTH */}

            <div>
              <label htmlFor="dateOfBirth">
                Date of Birth *
              </label>

              <br />

              <input
                id="dateOfBirth"
                type="date"
                {...register("dateOfBirth")}
              />

              {errors.dateOfBirth && (
                <p role="alert">
                  {errors.dateOfBirth.message}
                </p>
              )}
            </div>

            <br />

            {/* RELATIONSHIP */}

            <div>
              <label htmlFor="relationship">
                Relationship *
              </label>

              <br />

              <select
                id="relationship"
                {...register("relationship")}
              >
                <option value="">
                  Select Relationship
                </option>

                <option value="Spouse">
                  Spouse
                </option>

                <option value="Parent">
                  Parent
                </option>

                <option value="Sibling">
                  Sibling
                </option>

                <option value="Child">
                  Child
                </option>

                <option value="Friend">
                  Friend
                </option>

                <option value="Business Partner">
                  Business Partner
                </option>

                <option value="Other">
                  Other
                </option>
              </select>

              {errors.relationship && (
                <p role="alert">
                  {errors.relationship.message}
                </p>
              )}
            </div>

            <br />

            {/* MOBILE */}

            <div>
              <label htmlFor="mobileNumber">
                Mobile Number *
              </label>

              <br />

              <input
                id="mobileNumber"
                type="tel"
                inputMode="numeric"
                maxLength={10}
                {...register("mobileNumber")}
              />

              {errors.mobileNumber && (
                <p role="alert">
                  {errors.mobileNumber.message}
                </p>
              )}
            </div>

            <br />

            {/* EMAIL */}

            <div>
              <label htmlFor="email">
                Email *
              </label>

              <br />

              <input
                id="email"
                type="email"
                {...register("email")}
              />

              {errors.email && (
                <p role="alert">
                  {errors.email.message}
                </p>
              )}
            </div>
          </fieldset>

          <br />

          <fieldset>
            <legend>
              Identity & Income
            </legend>

            {/* PAN */}

            <div>
              <label htmlFor="panNumber">
                PAN Number *
              </label>

              <br />

              <input
                id="panNumber"
                type="text"
                maxLength={10}
                style={{
                  textTransform: "uppercase",
                }}
                {...register("panNumber")}
              />

              {errors.panNumber && (
                <p role="alert">
                  {errors.panNumber.message}
                </p>
              )}
            </div>

            <br />

            {/* AADHAAR */}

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
                {...register("aadhaarNumber")}
              />

              {errors.aadhaarNumber && (
                <p role="alert">
                  {
                    errors.aadhaarNumber
                      .message
                  }
                </p>
              )}
            </div>

            <br />

            {/* MONTHLY INCOME */}

            <div>
              <label htmlFor="monthlyIncome">
                Monthly Income *
              </label>

              <br />

              <input
                id="monthlyIncome"
                type="number"
                min="1"
                step="1"
                {...register(
                  "monthlyIncome",
                  {
                    valueAsNumber: true,
                  }
                )}
              />

              {errors.monthlyIncome && (
                <p role="alert">
                  {
                    errors.monthlyIncome
                      .message
                  }
                </p>
              )}
            </div>

            <br />

            {/* OCCUPATION */}

            <div>
              <label htmlFor="occupation">
                Occupation *
              </label>

              <br />

              <input
                id="occupation"
                type="text"
                {...register("occupation")}
              />

              {errors.occupation && (
                <p role="alert">
                  {errors.occupation.message}
                </p>
              )}
            </div>
          </fieldset>
        </>
      )}

      <br />

      <div>
        <button
          type="button"
          onClick={onBack}
        >
          Back
        </button>

        {" "}

        <button type="submit">
          Save & Continue
        </button>
      </div>
    </form>
  );
}

export default Step6CoApplicant;