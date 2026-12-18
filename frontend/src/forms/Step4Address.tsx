import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  step4Schema,
  type Step4FormData,
} from "../schemas/step4Schema";

import {
  lookupPinCode,
  type PinLookupResult,
} from "../utils/pinLookup";

type Step4SubmitData = Step4FormData;

type Step4AddressProps = {
  onBack: () => void;
  onNext: (data: Step4SubmitData) => void;
};

function Step4Address({
  onBack,
  onNext,
}: Step4AddressProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<Step4FormData>({
    resolver: zodResolver(step4Schema),

    defaultValues: {
      currentAddressLine1: "",
      currentAddressLine2: "",
      currentPinCode: "",
      currentCity: "",
      currentState: "",
      residenceType: "Owned",
      rentAmount: undefined,
      yearsAtCurrentAddress: 0,

      sameAsPermanentAddress: true,

      previousAddress: undefined,

      permanentAddress: undefined,
    },
  });

  const residenceType =
    watch("residenceType");

  const yearsAtCurrentAddress =
    watch("yearsAtCurrentAddress");

  const sameAsPermanentAddress =
    watch("sameAsPermanentAddress");

  const currentPinCode =
    watch("currentPinCode");

  const [pinLoading, setPinLoading] =
    useState(false);

  const [pinError, setPinError] =
    useState("");

  const [pinResult, setPinResult] =
    useState<PinLookupResult | null>(null);

  useEffect(() => {
    if (currentPinCode.length !== 6) {
      setPinResult(null);
      setPinError("");
      return;
    }

    if (!/^\d{6}$/.test(currentPinCode)) {
      return;
    }

    const lookup = async () => {
      setPinLoading(true);
      setPinError("");
      setPinResult(null);

      const result =
        await lookupPinCode(
          currentPinCode
        );

      setPinLoading(false);

      if (!result) {
        setPinError(
          "PIN Code not found."
        );
        return;
      }

      setPinResult(result);

      setValue(
        "currentCity",
        result.city,
        {
          shouldValidate: true,
        }
      );

      setValue(
        "currentState",
        result.state,
        {
          shouldValidate: true,
        }
      );
    };

    lookup();
  }, [
    currentPinCode,
    setValue,
  ]);

  const submitForm = (
    data: Step4FormData
  ) => {
    onNext(data);
  };

  return (
    <form
      onSubmit={handleSubmit(submitForm)}
    >
      <h2>Address Information</h2>

      {/* ================= CURRENT ADDRESS ================= */}

      <h3>Current Address</h3>

      <div>
        <label htmlFor="currentAddressLine1">
          Address Line 1 *
        </label>

        <br />

        <input
          id="currentAddressLine1"
          type="text"
          maxLength={200}
          {...register(
            "currentAddressLine1"
          )}
        />

        {errors.currentAddressLine1 && (
          <p role="alert">
            {
              errors
                .currentAddressLine1
                .message
            }
          </p>
        )}
      </div>

      <br />

      <div>
        <label htmlFor="currentAddressLine2">
          Address Line 2
        </label>

        <br />

        <input
          id="currentAddressLine2"
          type="text"
          maxLength={200}
          {...register(
            "currentAddressLine2"
          )}
        />

        {errors.currentAddressLine2 && (
          <p role="alert">
            {
              errors
                .currentAddressLine2
                .message
            }
          </p>
        )}
      </div>

      <br />

      {/* ================= PIN ================= */}

      <div>
        <label htmlFor="currentPinCode">
          PIN Code *
        </label>

        <br />

        <input
          id="currentPinCode"
          type="text"
          inputMode="numeric"
          maxLength={6}
          {...register(
            "currentPinCode"
          )}
        />

        {pinLoading && (
          <p>
            Looking up PIN Code...
          </p>
        )}

        {pinError && (
          <p role="alert">
            {pinError}
          </p>
        )}

        {pinResult && (
          <div>
            <p>
              City: {pinResult.city}
            </p>

            <p>
              State: {pinResult.state}
            </p>

            <p>
              Post Office:{" "}
              {pinResult.postOffice}
            </p>
          </div>
        )}

        {errors.currentPinCode && (
          <p role="alert">
            {
              errors
                .currentPinCode
                .message
            }
          </p>
        )}
      </div>

      <br />

      {/* ================= CITY ================= */}

      <div>
        <label htmlFor="currentCity">
          City *
        </label>

        <br />

        <input
          id="currentCity"
          type="text"
          {...register(
            "currentCity"
          )}
        />

        {errors.currentCity && (
          <p role="alert">
            {errors.currentCity.message}
          </p>
        )}
      </div>

      <br />

      {/* ================= STATE ================= */}

      <div>
        <label htmlFor="currentState">
          State *
        </label>

        <br />

        <input
          id="currentState"
          type="text"
          {...register(
            "currentState"
          )}
        />

        {errors.currentState && (
          <p role="alert">
            {
              errors.currentState
                .message
            }
          </p>
        )}
      </div>

      <br />

      {/* ================= RESIDENCE TYPE ================= */}

      <div>
        <label htmlFor="residenceType">
          Residence Type *
        </label>

        <br />

        <select
          id="residenceType"
          {...register(
            "residenceType"
          )}
        >
          <option value="Owned">
            Owned
          </option>

          <option value="Rented">
            Rented
          </option>

          <option value="Company">
            Company
          </option>

          <option value="Family">
            Family
          </option>
        </select>
      </div>

      <br />

      {/* ================= RENT ================= */}

      {residenceType === "Rented" && (
        <div>
          <label htmlFor="rentAmount">
            Monthly Rent Amount *
          </label>

          <br />

          <input
            id="rentAmount"
            type="number"
            min="0"
            {...register(
              "rentAmount",
              {
                valueAsNumber: true,
              }
            )}
          />

          {errors.rentAmount && (
            <p role="alert">
              {
                errors.rentAmount
                  .message
              }
            </p>
          )}
        </div>
      )}

      <br />

      {/* ================= YEARS ================= */}

      <div>
        <label htmlFor="yearsAtCurrentAddress">
          Years at Current Address *
        </label>

        <br />

        <input
          id="yearsAtCurrentAddress"
          type="number"
          min="0"
          max="50"
          step="1"
          {...register(
            "yearsAtCurrentAddress",
            {
              valueAsNumber: true,
            }
          )}
        />

        {errors.yearsAtCurrentAddress && (
          <p role="alert">
            {
              errors
                .yearsAtCurrentAddress
                .message
            }
          </p>
        )}
      </div>

      <br />

      {/* ================= PREVIOUS ADDRESS ================= */}

      {yearsAtCurrentAddress < 1 && (
        <fieldset>
          <legend>
            Previous Address
          </legend>

          <div>
            <label htmlFor="previousAddressLine1">
              Address Line 1 *
            </label>

            <br />

            <input
              id="previousAddressLine1"
              type="text"
              maxLength={200}
              {...register(
                "previousAddress.previousAddressLine1"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="previousAddressLine2">
              Address Line 2
            </label>

            <br />

            <input
              id="previousAddressLine2"
              type="text"
              maxLength={200}
              {...register(
                "previousAddress.previousAddressLine2"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="previousPinCode">
              PIN Code *
            </label>

            <br />

            <input
              id="previousPinCode"
              type="text"
              inputMode="numeric"
              maxLength={6}
              {...register(
                "previousAddress.previousPinCode"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="previousCity">
              City *
            </label>

            <br />

            <input
              id="previousCity"
              type="text"
              {...register(
                "previousAddress.previousCity"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="previousState">
              State *
            </label>

            <br />

            <input
              id="previousState"
              type="text"
              {...register(
                "previousAddress.previousState"
              )}
            />
          </div>
        </fieldset>
      )}

      <br />

      {/* ================= PERMANENT ADDRESS ================= */}

      <fieldset>
        <legend>
          Permanent Address
        </legend>

        <label>
          <input
            type="checkbox"
            {...register(
              "sameAsPermanentAddress"
            )}
          />

          {" "}
          Same as Current Address
        </label>
      </fieldset>

      {!sameAsPermanentAddress && (
        <fieldset>
          <legend>
            Permanent Address Details
          </legend>

          <div>
            <label htmlFor="permanentAddressLine1">
              Address Line 1 *
            </label>

            <br />

            <input
              id="permanentAddressLine1"
              type="text"
              maxLength={200}
              {...register(
                "permanentAddress.permanentAddressLine1"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="permanentAddressLine2">
              Address Line 2
            </label>

            <br />

            <input
              id="permanentAddressLine2"
              type="text"
              maxLength={200}
              {...register(
                "permanentAddress.permanentAddressLine2"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="permanentPinCode">
              PIN Code *
            </label>

            <br />

            <input
              id="permanentPinCode"
              type="text"
              inputMode="numeric"
              maxLength={6}
              {...register(
                "permanentAddress.permanentPinCode"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="permanentCity">
              City *
            </label>

            <br />

            <input
              id="permanentCity"
              type="text"
              {...register(
                "permanentAddress.permanentCity"
              )}
            />
          </div>

          <br />

          <div>
            <label htmlFor="permanentState">
              State *
            </label>

            <br />

            <input
              id="permanentState"
              type="text"
              {...register(
                "permanentAddress.permanentState"
              )}
            />
          </div>
        </fieldset>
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

        <button type="submit">
          Save & Continue
        </button>
      </div>
    </form>
  );
}

export default Step4Address;