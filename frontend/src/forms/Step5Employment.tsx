import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  step5Schema,
  type Step5FormData,
} from "../schemas/step5Schema";

type Step5EmploymentProps = {
  onBack: () => void;
  onNext: (data: Step5FormData) => void;
};

function Step5Employment({
  onBack,
  onNext,
}: Step5EmploymentProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Step5FormData>({
    resolver: zodResolver(step5Schema),

    defaultValues: {
      employmentType: "Salaried",

      companyName: "",
      designation: "",

      monthlyNetSalary: undefined,

      yearsOfExperience: 0,

      businessName: "",
      businessType: "",

      annualTurnover: undefined,
      yearsInBusiness: undefined,

      monthlyIncome: undefined,

      gstNumber: "",

      businessAddress: {
        addressLine1: "",
        addressLine2: "",
        pinCode: "",
        city: "",
        state: "",
      },
    },
  });

  const employmentType =
    watch("employmentType");

  const submitForm = (
    data: Step5FormData
  ) => {
    onNext(data);
  };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
    >
      <h2>Employment & Income</h2>

      {/* ================= EMPLOYMENT TYPE ================= */}

      <div>
        <label htmlFor="employmentType">
          Employment Type *
        </label>

        <br />

        <select
          id="employmentType"
          {...register("employmentType")}
        >
          <option value="Salaried">
            Salaried
          </option>

          <option value="Self-Employed">
            Self-Employed
          </option>

          <option value="Business Owner">
            Business Owner
          </option>
        </select>

        {errors.employmentType && (
          <p role="alert">
            {errors.employmentType.message}
          </p>
        )}
      </div>

      <br />

      {/* ==================================================
          SALARIED
          ================================================== */}

      {employmentType === "Salaried" && (
        <fieldset>
          <legend>
            Salaried Employment
          </legend>

          {/* COMPANY */}

          <div>
            <label htmlFor="companyName">
              Company Name *
            </label>

            <br />

            <input
              id="companyName"
              type="text"
              maxLength={150}
              {...register("companyName")}
            />

            {errors.companyName && (
              <p role="alert">
                {errors.companyName.message}
              </p>
            )}
          </div>

          <br />

          {/* DESIGNATION */}

          <div>
            <label htmlFor="designation">
              Designation *
            </label>

            <br />

            <input
              id="designation"
              type="text"
              maxLength={100}
              {...register("designation")}
            />

            {errors.designation && (
              <p role="alert">
                {errors.designation.message}
              </p>
            )}
          </div>

          <br />

          {/* MONTHLY NET SALARY */}

          <div>
            <label htmlFor="monthlyNetSalary">
              Monthly Net Salary *
            </label>

            <br />

            <input
              id="monthlyNetSalary"
              type="number"
              min="0"
              step="1"
              {...register(
                "monthlyNetSalary",
                {
                  valueAsNumber: true,
                }
              )}
            />

            {errors.monthlyNetSalary && (
              <p role="alert">
                {
                  errors
                    .monthlyNetSalary
                    .message
                }
              </p>
            )}
          </div>
        </fieldset>
      )}

      {/* ==================================================
          SELF-EMPLOYED / BUSINESS OWNER
          ================================================== */}

      {(employmentType ===
        "Self-Employed" ||
        employmentType ===
          "Business Owner") && (
        <fieldset>
          <legend>
            Business Information
          </legend>

          {/* BUSINESS NAME */}

          <div>
            <label htmlFor="businessName">
              Business Name *
            </label>

            <br />

            <input
              id="businessName"
              type="text"
              maxLength={150}
              {...register("businessName")}
            />

            {errors.businessName && (
              <p role="alert">
                {errors.businessName.message}
              </p>
            )}
          </div>

          <br />

          {/* BUSINESS TYPE */}

          <div>
            <label htmlFor="businessType">
              Business Type *
            </label>

            <br />

            <select
              id="businessType"
              {...register("businessType")}
            >
              <option value="">
                Select Business Type
              </option>

              <option value="Proprietorship">
                Proprietorship
              </option>

              <option value="Partnership">
                Partnership
              </option>

              <option value="LLP">
                LLP
              </option>

              <option value="Private Limited">
                Private Limited
              </option>

              <option value="Public Limited">
                Public Limited
              </option>
            </select>

            {errors.businessType && (
              <p role="alert">
                {errors.businessType.message}
              </p>
            )}
          </div>

          <br />

          {/* ANNUAL TURNOVER */}

          <div>
            <label htmlFor="annualTurnover">
              Annual Turnover *
            </label>

            <br />

            <input
              id="annualTurnover"
              type="number"
              min="0"
              step="1"
              {...register(
                "annualTurnover",
                {
                  valueAsNumber: true,
                }
              )}
            />

            {errors.annualTurnover && (
              <p role="alert">
                {
                  errors
                    .annualTurnover
                    .message
                }
              </p>
            )}
          </div>

          <br />

          {/* YEARS IN BUSINESS */}

          <div>
            <label htmlFor="yearsInBusiness">
              Years in Business *
            </label>

            <br />

            <input
              id="yearsInBusiness"
              type="number"
              min="0"
              max="100"
              step="1"
              {...register(
                "yearsInBusiness",
                {
                  valueAsNumber: true,
                }
              )}
            />

            {errors.yearsInBusiness && (
              <p role="alert">
                {
                  errors
                    .yearsInBusiness
                    .message
                }
              </p>
            )}
          </div>
        </fieldset>
      )}

      <br />

      {/* ==================================================
          SELF-EMPLOYED ONLY
          ================================================== */}

      {employmentType ===
        "Self-Employed" && (
        <fieldset>
          <legend>
            Self-Employed Income
          </legend>

          <div>
            <label htmlFor="monthlyIncome">
              Monthly Income *
            </label>

            <br />

            <input
              id="monthlyIncome"
              type="number"
              min="0"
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
                  errors
                    .monthlyIncome
                    .message
                }
              </p>
            )}
          </div>
        </fieldset>
      )}

      {/* ==================================================
          BUSINESS OWNER ONLY
          ================================================== */}

      {employmentType ===
        "Business Owner" && (
        <fieldset>
          <legend>
            Business Owner Details
          </legend>

          <div>
            <label htmlFor="gstNumber">
              GST Number *
            </label>

            <br />

            <input
              id="gstNumber"
              type="text"
              maxLength={15}
              style={{
                textTransform: "uppercase",
              }}
              {...register("gstNumber")}
            />

            {errors.gstNumber && (
              <p role="alert">
                {errors.gstNumber.message}
              </p>
            )}
          </div>
        </fieldset>
      )}

      <br />

      {/* ==================================================
          EXPERIENCE
          ================================================== */}

      <fieldset>
        <legend>
          Experience
        </legend>

        <div>
          <label htmlFor="yearsOfExperience">
            Total Years of Experience *
          </label>

          <br />

          <input
            id="yearsOfExperience"
            type="number"
            min="0"
            max="50"
            step="1"
            {...register(
              "yearsOfExperience",
              {
                valueAsNumber: true,
              }
            )}
          />

          {errors.yearsOfExperience && (
            <p role="alert">
              {
                errors
                  .yearsOfExperience
                  .message
              }
            </p>
          )}
        </div>
      </fieldset>

      <br />

      {/* ==================================================
          BUSINESS ADDRESS
          ================================================== */}

      {(employmentType ===
        "Self-Employed" ||
        employmentType ===
          "Business Owner") && (
        <fieldset>
          <legend>
            Business Address
          </legend>

          {/* ADDRESS LINE 1 */}

          <div>
            <label htmlFor="businessAddressLine1">
              Address Line 1 *
            </label>

            <br />

            <input
              id="businessAddressLine1"
              type="text"
              maxLength={200}
              {...register(
                "businessAddress.addressLine1"
              )}
            />

            {errors.businessAddress
              ?.addressLine1 && (
              <p role="alert">
                {
                  errors.businessAddress
                    .addressLine1.message
                }
              </p>
            )}
          </div>

          <br />

          {/* ADDRESS LINE 2 */}

          <div>
            <label htmlFor="businessAddressLine2">
              Address Line 2
            </label>

            <br />

            <input
              id="businessAddressLine2"
              type="text"
              maxLength={200}
              {...register(
                "businessAddress.addressLine2"
              )}
            />

            {errors.businessAddress
              ?.addressLine2 && (
              <p role="alert">
                {
                  errors.businessAddress
                    .addressLine2.message
                }
              </p>
            )}
          </div>

          <br />

          {/* PIN CODE */}

          <div>
            <label htmlFor="businessPinCode">
              PIN Code *
            </label>

            <br />

            <input
              id="businessPinCode"
              type="text"
              inputMode="numeric"
              maxLength={6}
              {...register(
                "businessAddress.pinCode"
              )}
            />

            {errors.businessAddress
              ?.pinCode && (
              <p role="alert">
                {
                  errors.businessAddress
                    .pinCode.message
                }
              </p>
            )}
          </div>

          <br />

          {/* CITY */}

          <div>
            <label htmlFor="businessCity">
              City *
            </label>

            <br />

            <input
              id="businessCity"
              type="text"
              {...register(
                "businessAddress.city"
              )}
            />

            {errors.businessAddress
              ?.city && (
              <p role="alert">
                {
                  errors.businessAddress
                    .city.message
                }
              </p>
            )}
          </div>

          <br />

          {/* STATE */}

          <div>
            <label htmlFor="businessState">
              State *
            </label>

            <br />

            <input
              id="businessState"
              type="text"
              {...register(
                "businessAddress.state"
              )}
            />

            {errors.businessAddress
              ?.state && (
              <p role="alert">
                {
                  errors.businessAddress
                    .state.message
                }
              </p>
            )}
          </div>
        </fieldset>
      )}

      <br />

      {/* ==================================================
          NAVIGATION
          ================================================== */}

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

export default Step5Employment;