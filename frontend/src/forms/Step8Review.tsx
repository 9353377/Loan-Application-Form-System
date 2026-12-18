import { useMemo, useState } from "react";

import { useLoanApplication } from "../context/LoanApplicationContext";

import ESignaturePad from "../components/ESignaturePad";

type Step8ReviewProps = {
  onBack: () => void;
  onSubmit: () => void;
};

function Step8Review({
  onBack,
  onSubmit,
}: Step8ReviewProps) {
  const {
    applicationData,
    updateApplicationData,
  } = useLoanApplication();

  const [submitted, setSubmitted] =
    useState(false);

  const [consents, setConsents] = useState({
    informationAccuracy: false,
    termsAndConditions: false,
    creditCheck: false,
    communication: false,
  });

  const [eSignature, setESignature] =
    useState<string | null>(
      applicationData.step8?.eSignature ??
        null
    );

  /* ==================================================
     FINANCIAL CALCULATION
     ================================================== */

  const loanAmount =
    applicationData.step1?.loanAmount ?? 0;

  const tenure =
    applicationData.step1?.loanTenure ?? 0;

  const annualInterestRate = 12;

  const monthlyRate =
    annualInterestRate / 12 / 100;

  const emi =
    loanAmount > 0 && tenure > 0
      ? Math.round(
          (loanAmount *
            monthlyRate *
            Math.pow(
              1 + monthlyRate,
              tenure
            )) /
            (Math.pow(
              1 + monthlyRate,
              tenure
            ) - 1)
        )
      : 0;

  const processingFee =
    Math.round(loanAmount * 0.02);

  const totalBorrowing =
    emi > 0
      ? emi * tenure + processingFee
      : 0;

  /* ==================================================
     CONSENT VALIDATION
     ================================================== */

  const allConsentsAccepted = useMemo(
    () =>
      consents.informationAccuracy &&
      consents.termsAndConditions &&
      consents.creditCheck &&
      consents.communication,
    [consents]
  );

  const canSubmit =
    allConsentsAccepted &&
    Boolean(eSignature);

  /* ==================================================
     CONSENT HANDLER
     ================================================== */

  const handleConsentChange = (
    name: keyof typeof consents
  ) => {
    setConsents((previous) => {
      const updated = {
        ...previous,
        [name]: !previous[name],
      };

      return updated;
    });
  };

  /* ==================================================
     SIGNATURE HANDLER
     ================================================== */

  const handleSignatureChange = (
    signature: string | null
  ) => {
    setESignature(signature);

    updateApplicationData({
      step8: {
        consentDeclaration:
          consents.informationAccuracy,
        termsAccepted:
          consents.termsAndConditions,
        eSignature: signature,
      },
    });
  };

  /* ==================================================
     SUBMIT
     ================================================== */

  const handleSubmit = () => {
    if (!allConsentsAccepted) {
      return;
    }

    if (!eSignature) {
      return;
    }

    updateApplicationData({
      step8: {
        consentDeclaration: true,
        termsAccepted: true,
        eSignature,
      },
    });

    setSubmitted(true);

    onSubmit();
  };

  /* ==================================================
     SUCCESS SCREEN
     ================================================== */

  if (submitted) {
    const reference =
      `LOAN-${Date.now()
        .toString()
        .slice(-8)}`;

    return (
      <section>
        <h2>
          Application Submitted Successfully
        </h2>

        <p>
          Your loan application has been
          submitted successfully.
        </p>

        <p>
          <strong>
            Application Reference:
          </strong>{" "}
          {reference}
        </p>

        <p>
          Please keep this reference number
          for future communication.
        </p>

        {eSignature && (
          <section>
            <h3>
              Electronic Signature
            </h3>

            <p>
              Your e-signature has been
              successfully captured.
            </p>

            <img
              src={eSignature}
              alt="Applicant electronic signature"
              style={{
                display: "block",
                width: "300px",
                maxWidth: "100%",
                height: "120px",
                objectFit: "contain",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                backgroundColor: "#ffffff",
              }}
            />
          </section>
        )}
      </section>
    );
  }

  /* ==================================================
     REVIEW PAGE
     ================================================== */

  return (
    <section>
      <h2>
        Review Your Application
      </h2>

      <p>
        Please review all the information
        carefully before submitting your
        application.
      </p>

      {/* ==================================================
          FINANCIAL SUMMARY
          ================================================== */}

      <section>
        <h3>
          Pre-Approval Summary
        </h3>

        <p>
          <strong>
            Requested Loan Amount:
          </strong>{" "}
          ₹
          {loanAmount.toLocaleString(
            "en-IN"
          )}
        </p>

        <p>
          <strong>
            Loan Tenure:
          </strong>{" "}
          {tenure} months
        </p>

        <p>
          <strong>
            Indicative Interest Rate:
          </strong>{" "}
          {annualInterestRate}% p.a.
        </p>

        <p>
          <strong>
            Indicative Monthly EMI:
          </strong>{" "}
          ₹
          {emi.toLocaleString(
            "en-IN"
          )}
        </p>

        <p>
          <strong>
            Estimated Processing Fee:
          </strong>{" "}
          ₹
          {processingFee.toLocaleString(
            "en-IN"
          )}
        </p>

        <p>
          <strong>
            Estimated Total Borrowing:
          </strong>{" "}
          ₹
          {totalBorrowing.toLocaleString(
            "en-IN"
          )}
        </p>

        <small>
          These figures are indicative and
          are not a final loan offer.
        </small>
      </section>

      <hr />

      {/* ==================================================
          STEP 1
          ================================================== */}

      <section>
        <h3>
          1. Loan Details
        </h3>

        {applicationData.step1 ? (
          <>
            <p>
              <strong>
                Loan Type:
              </strong>{" "}
              {
                applicationData.step1
                  .loanType
              }
            </p>

            <p>
              <strong>
                Loan Amount:
              </strong>{" "}
              ₹
              {applicationData.step1.loanAmount.toLocaleString(
                "en-IN"
              )}
            </p>

            <p>
              <strong>
                Loan Tenure:
              </strong>{" "}
              {
                applicationData.step1
                  .loanTenure
              }{" "}
              months
            </p>

            <p>
              <strong>
                Loan Purpose:
              </strong>{" "}
              {
                applicationData.step1
                  .loanPurpose
              }
            </p>

            {applicationData.step1
              .referralCode && (
              <p>
                <strong>
                  Referral Code:
                </strong>{" "}
                {
                  applicationData.step1
                    .referralCode
                }
              </p>
            )}
          </>
        ) : (
          <p>
            No loan details available.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 2
          ================================================== */}

      <section>
        <h3>
          2. Personal Information
        </h3>

        {applicationData.step2 ? (
          <>
            <p>
              <strong>
                Full Name:
              </strong>{" "}
              {
                applicationData.step2
                  .fullName
              }
            </p>

            <p>
              <strong>
                Date of Birth:
              </strong>{" "}
              {
                applicationData.step2
                  .dateOfBirth
              }
            </p>

            <p>
              <strong>
                Gender:
              </strong>{" "}
              {
                applicationData.step2
                  .gender
              }
            </p>

            <p>
              <strong>
                Marital Status:
              </strong>{" "}
              {
                applicationData.step2
                  .maritalStatus
              }
            </p>

            <p>
              <strong>
                Father's Name:
              </strong>{" "}
              {
                applicationData.step2
                  .fatherName
              }
            </p>

            <p>
              <strong>
                Mother's Name:
              </strong>{" "}
              {
                applicationData.step2
                  .motherName
              }
            </p>

            <p>
              <strong>
                Email:
              </strong>{" "}
              {
                applicationData.step2
                  .email
              }
            </p>

            <p>
              <strong>
                Mobile:
              </strong>{" "}
              {
                applicationData.step2
                  .mobileNumber
              }
            </p>
          </>
        ) : (
          <p>
            No personal information
            available.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 3
          ================================================== */}

      <section>
        <h3>
          3. KYC Information
        </h3>

        {applicationData.step3 ? (
          <>
            <p>
              <strong>
                PAN:
              </strong>{" "}
              {
                applicationData.step3
                  .panNumber
              }
            </p>

            <p>
              <strong>
                Aadhaar:
              </strong>{" "}
              {
                applicationData.step3
                  .aadhaarNumber
              }
            </p>

            <p>
              <strong>
                Voter ID:
              </strong>{" "}
              {
                applicationData.step3
                  .voterId ||
                "Not provided"
              }
            </p>

            <p>
              <strong>
                Passport:
              </strong>{" "}
              {
                applicationData.step3
                  .passport ||
                "Not provided"
              }
            </p>

            <p>
              <strong>
                PAN Verified:
              </strong>{" "}
              {
                applicationData.step3
                  .panVerified
                  ? "Yes"
                  : "No"
              }
            </p>

            <p>
              <strong>
                Aadhaar Verified:
              </strong>{" "}
              {
                applicationData.step3
                  .aadhaarVerified
                  ? "Yes"
                  : "No"
              }
            </p>
          </>
        ) : (
          <p>
            No KYC information available.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 4
          ================================================== */}

      <section>
        <h3>
          4. Address
        </h3>

        {applicationData.step4 ? (
          <>
            <p>
              <strong>
                Current Address:
              </strong>
            </p>

            <p>
              {
                applicationData.step4
                  .currentAddressLine1
              }
              <br />

              {applicationData.step4
                .currentAddressLine2 && (
                <>
                  {
                    applicationData
                      .step4
                      .currentAddressLine2
                  }
                  <br />
                </>
              )}

              {
                applicationData.step4
                  .currentCity
              }
              ,{" "}
              {
                applicationData.step4
                  .currentState
              }{" "}
              -{" "}
              {
                applicationData.step4
                  .currentPinCode
              }
            </p>

            <p>
              <strong>
                Residence Type:
              </strong>{" "}
              {
                applicationData.step4
                  .residenceType
              }
            </p>

            <p>
              <strong>
                Years at Current Address:
              </strong>{" "}
              {
                applicationData.step4
                  .yearsAtCurrentAddress
              }
            </p>
          </>
        ) : (
          <p>
            No address information
            available.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 5
          ================================================== */}

      <section>
        <h3>
          5. Employment
        </h3>

        {applicationData.step5 ? (
          <>
            <p>
              <strong>
                Employment Type:
              </strong>{" "}
              {
                applicationData.step5
                  .employmentType
              }
            </p>

            {applicationData.step5
              .companyName && (
              <p>
                <strong>
                  Company:
                </strong>{" "}
                {
                  applicationData.step5
                    .companyName
                }
              </p>
            )}

            {applicationData.step5
              .designation && (
              <p>
                <strong>
                  Designation:
                </strong>{" "}
                {
                  applicationData.step5
                    .designation
                }
              </p>
            )}

            {applicationData.step5
              .businessName && (
              <p>
                <strong>
                  Business:
                </strong>{" "}
                {
                  applicationData.step5
                    .businessName
                }
              </p>
            )}

            {applicationData.step5
              .businessType && (
              <p>
                <strong>
                  Business Type:
                </strong>{" "}
                {
                  applicationData.step5
                    .businessType
                }
              </p>
            )}

            <p>
              <strong>
                Years of Experience:
              </strong>{" "}
              {
                applicationData.step5
                  .yearsOfExperience
              }
            </p>
          </>
        ) : (
          <p>
            No employment information
            available.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 6
          ================================================== */}

      <section>
        <h3>
          6. Co-Applicant / Guarantor
        </h3>

        {applicationData.step6 ? (
          <>
            <p>
              <strong>
                Applicant Type:
              </strong>{" "}
              {
                applicationData.step6
                  .applicantType
              }
            </p>

            {applicationData.step6
              .applicantType !==
              "None" && (
              <>
                <p>
                  <strong>
                    Full Name:
                  </strong>{" "}
                  {
                    applicationData.step6
                      .fullName
                  }
                </p>

                <p>
                  <strong>
                    Relationship:
                  </strong>{" "}
                  {
                    applicationData.step6
                      .relationship
                  }
                </p>

                <p>
                  <strong>
                    Mobile:
                  </strong>{" "}
                  {
                    applicationData.step6
                      .mobileNumber
                  }
                </p>

                <p>
                  <strong>
                    Occupation:
                  </strong>{" "}
                  {
                    applicationData.step6
                      .occupation
                  }
                </p>
              </>
            )}
          </>
        ) : (
          <p>
            No co-applicant or guarantor
            information available.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 7
          ================================================== */}

      <section>
        <h3>
          7. Documents
        </h3>

        {applicationData.step7 ? (
          <>
            <p>
              <strong>
                Salary Slip:
              </strong>{" "}
              {
                applicationData.step7
                  .salarySlip?.name ||
                "Not uploaded"
              }
            </p>

            <p>
              <strong>
                Bank Statement:
              </strong>{" "}
              {
                applicationData.step7
                  .bankStatement?.name ||
                "Not uploaded"
              }
            </p>

            <p>
              <strong>
                Address Proof:
              </strong>{" "}
              {
                applicationData.step7
                  .addressProof?.name ||
                "Not uploaded"
              }
            </p>

            <p>
              <strong>
                Income Proof:
              </strong>{" "}
              {
                applicationData.step7
                  .incomeProof?.name ||
                "Not uploaded"
              }
            </p>

            <p>
              <strong>
                Additional Document:
              </strong>{" "}
              {
                applicationData.step7
                  .additionalDocument
                  ?.name ||
                "Not uploaded"
              }
            </p>
          </>
        ) : (
          <p>
            No documents uploaded.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          STEP 8 - E-SIGNATURE
          ================================================== */}

      <section>
        <h3>
          8. E-Signature
        </h3>

        <p>
          Please sign below using your mouse,
          touchpad, or touchscreen.
        </p>

        <ESignaturePad
          initialSignature={eSignature}
          onSignatureChange={
            handleSignatureChange
          }
        />

        {eSignature ? (
          <div
            style={{
              marginTop: "15px",
            }}
          >
            <p>
              <strong>
                E-Signature Preview
              </strong>
            </p>

            <img
              src={eSignature}
              alt="Electronic signature preview"
              style={{
                width: "300px",
                maxWidth: "100%",
                height: "120px",
                objectFit: "contain",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                backgroundColor: "#fff",
              }}
            />
          </div>
        ) : (
          <p
            role="alert"
            style={{
              color: "#dc2626",
            }}
          >
            Please provide your e-signature
            before submitting.
          </p>
        )}
      </section>

      <hr />

      {/* ==================================================
          FINAL CONSENT
          ================================================== */}

      <section>
        <h3>
          Final Consent
        </h3>

        <label>
          <input
            type="checkbox"
            checked={
              consents.informationAccuracy
            }
            onChange={() =>
              handleConsentChange(
                "informationAccuracy"
              )
            }
          />{" "}
          I confirm that all information
          provided in this application is
          accurate and complete.
        </label>

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={
              consents.termsAndConditions
            }
            onChange={() =>
              handleConsentChange(
                "termsAndConditions"
              )
            }
          />{" "}
          I agree to the applicable loan
          terms and conditions.
        </label>

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={
              consents.creditCheck
            }
            onChange={() =>
              handleConsentChange(
                "creditCheck"
              )
            }
          />{" "}
          I authorize the required credit
          and eligibility checks.
        </label>

        <br />
        <br />

        <label>
          <input
            type="checkbox"
            checked={
              consents.communication
            }
            onChange={() =>
              handleConsentChange(
                "communication"
              )
            }
          />{" "}
          I agree to receive communication
          regarding this application.
        </label>
      </section>

      <hr />

      {/* ==================================================
          ACTIONS
          ================================================== */}

      <div>
        <button
          type="button"
          onClick={onBack}
        >
          Back
        </button>

        {" "}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!canSubmit}
        >
          Submit Application
        </button>
      </div>

      {!allConsentsAccepted && (
        <p
          role="alert"
          style={{
            color: "#dc2626",
          }}
        >
          Please accept all four consents
          before submitting your application.
        </p>
      )}

      {allConsentsAccepted &&
        !eSignature && (
          <p
            role="alert"
            style={{
              color: "#dc2626",
            }}
          >
            Please provide your e-signature
            before submitting your application.
          </p>
        )}
    </section>
  );
}

export default Step8Review;