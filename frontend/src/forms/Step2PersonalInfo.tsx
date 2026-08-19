import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  step2Schema,
  type Step2FormData,
} from "../schemas/step2Schema";

type Step2PersonalInfoProps = {
  onNext: (data: Step2FormData) => void;
  onBack: () => void;
};

function Step2PersonalInfo({
  onNext,
  onBack,
}: Step2PersonalInfoProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Step2FormData>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      fullName: "",
      dateOfBirth: "",
      gender: undefined,
      maritalStatus: "",
      fatherName: "",
      motherName: "",
      email: "",
      mobileNumber: "",
      alternateMobile: "",
    },
  });

  const submitForm = (data: Step2FormData) => {
    console.log("Step 2 data:", data);
    onNext(data);
  };

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <h2>Personal Information</h2>

      {/* Full Name */}
      <div>
        <label htmlFor="fullName">
          Full Name (as per PAN) *
        </label>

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

      {/* Date of Birth */}
      <div>
        <label htmlFor="dateOfBirth">
          Date of Birth *
        </label>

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

      {/* Gender */}
      <fieldset>
        <legend>Gender *</legend>

        {["Male", "Female", "Other"].map((gender) => (
          <label key={gender}>
            <input
              type="radio"
              value={gender}
              {...register("gender")}
            />
            {gender}
          </label>
        ))}

        {errors.gender && (
          <p role="alert">
            {errors.gender.message}
          </p>
        )}
      </fieldset>

      {/* Marital Status */}
      <div>
        <label htmlFor="maritalStatus">
          Marital Status *
        </label>

        <select
          id="maritalStatus"
          {...register("maritalStatus")}
        >
          <option value="">
            Select marital status
          </option>
          <option value="Single">Single</option>
          <option value="Married">Married</option>
          <option value="Divorced">Divorced</option>
          <option value="Widowed">Widowed</option>
        </select>

        {errors.maritalStatus && (
          <p role="alert">
            {errors.maritalStatus.message}
          </p>
        )}
      </div>

      {/* Father's Name */}
      <div>
        <label htmlFor="fatherName">
          Father's Name *
        </label>

        <input
          id="fatherName"
          type="text"
          {...register("fatherName")}
        />

        {errors.fatherName && (
          <p role="alert">
            {errors.fatherName.message}
          </p>
        )}
      </div>

      {/* Mother's Name */}
      <div>
        <label htmlFor="motherName">
          Mother's Name *
        </label>

        <input
          id="motherName"
          type="text"
          {...register("motherName")}
        />

        {errors.motherName && (
          <p role="alert">
            {errors.motherName.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email">
          Email *
        </label>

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

      {/* Mobile */}
      <div>
        <label htmlFor="mobileNumber">
          Mobile Number *
        </label>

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

      {/* Alternate Mobile */}
      <div>
        <label htmlFor="alternateMobile">
          Alternate Mobile
        </label>

        <input
          id="alternateMobile"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          {...register("alternateMobile")}
        />

        {errors.alternateMobile && (
          <p role="alert">
            {errors.alternateMobile.message}
          </p>
        )}
      </div>

      <div>
        <button
          type="button"
          onClick={onBack}
        >
          Back
        </button>

        <button type="submit">
          Save & Continue
        </button>
      </div>
    </form>
  );
}

export default Step2PersonalInfo;