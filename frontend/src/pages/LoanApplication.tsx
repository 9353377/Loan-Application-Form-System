import { LOAN_STEPS } from "../constants/loanSteps";

import Step1LoanDetails from "../forms/Step1LoanDetails";
import Step2PersonalInfo from "../forms/Step2PersonalInfo";
import Step3KYC from "../forms/Step3KYC";
import Step4Address from "../forms/Step4Address";
import Step5Employment from "../forms/Step5Employment";
import Step6CoApplicant from "../forms/Step6CoApplicant";
import Step7Documents from "../forms/Step7Documents";
import Step8Review from "../forms/Step8Review";

import { useLoanApplication } from "../context/LoanApplicationContext";

function LoanApplication() {
  const {
    currentStep,
    setCurrentStep,
    updateApplicationData,
  } = useLoanApplication();

  const steps = [
    "Personal Information",
    "Employment",
    "Income",
    "Loan Details",
    "Documents",
    "Verification",
    "Review",
    "Submit",
  ];

  const isLastStep =
    currentStep === LOAN_STEPS.length;

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f7fb",
        padding: "24px 16px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* =====================================================
            HEADER
        ====================================================== */}

        <header
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "26px 28px 24px",
            marginBottom: "20px",
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "30px",
              lineHeight: "1.2",
              fontWeight: 700,
              color: "#0f2747",
            }}
          >
            Loan Application Form
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              fontSize: "14px",
              color: "#64748b",
            }}
          >
            Complete the following steps to submit your loan application.
          </p>

          {/* =================================================
              STEP PROGRESS
          ================================================== */}

          <div
            style={{
              marginTop: "30px",
              width: "100%",
              overflowX: "auto",
            }}
          >
            <div
              style={{
                minWidth: "850px",
                display: "flex",
                alignItems: "flex-start",
                width: "100%",
              }}
            >
              {steps.map((label, index) => {
                const stepNumber = index + 1;

                const completed =
                  stepNumber < currentStep;

                const active =
                  stepNumber === currentStep;

                return (
                  <div
                    key={label}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      flex: 1,
                    }}
                  >
                    {/* STEP ITEM */}

                    <div
                      style={{
                        width: "110px",
                        minWidth: "110px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                      }}
                    >
                      {/* NUMBER CIRCLE */}

                      <div
                        style={{
                          width: "42px",
                          height: "42px",
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          boxSizing: "border-box",

                          fontSize: "14px",
                          fontWeight: 700,

                          backgroundColor:
                            completed || active
                              ? active
                                ? "#2563eb"
                                : "#16a34a"
                              : "#ffffff",

                          color:
                            completed || active
                              ? "#ffffff"
                              : "#64748b",

                          border:
                            completed || active
                              ? active
                                ? "2px solid #2563eb"
                                : "2px solid #16a34a"
                              : "2px solid #cbd5e1",

                          transition: "all 0.2s ease",
                        }}
                      >
                        {completed ? "✓" : stepNumber}
                      </div>

                      {/* STEP LABEL */}

                      <div
                        style={{
                          marginTop: "9px",
                          fontSize: "12px",
                          lineHeight: "16px",
                          fontWeight: active ? 700 : 600,

                          color: active
                            ? "#2563eb"
                            : completed
                            ? "#16a34a"
                            : "#64748b",
                        }}
                      >
                        {label}
                      </div>
                    </div>

                    {/* CONNECTING LINE */}

                    {stepNumber < steps.length && (
                      <div
                        style={{
                          flex: 1,
                          height: "2px",
                          marginTop: "20px",
                          backgroundColor:
                            stepNumber < currentStep
                              ? "#16a34a"
                              : "#e2e8f0",
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </header>

        {/* =====================================================
            FORM
        ====================================================== */}

        <section
          style={{
            backgroundColor: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "24px",
            boxShadow: "0 2px 8px rgba(15, 23, 42, 0.05)",
            boxSizing: "border-box",
          }}
        >
          {/* ================= STEP 1 ================= */}

          {currentStep === 1 && (
            <Step1LoanDetails
              onNext={(data) => {
                updateApplicationData({
                  step1: data,
                });

                setCurrentStep(2);
              }}
            />
          )}

          {/* ================= STEP 2 ================= */}

          {currentStep === 2 && (
            <Step2PersonalInfo
              onBack={() => {
                setCurrentStep(1);
              }}
              onNext={(data) => {
                updateApplicationData({
                  step2: data,
                });

                setCurrentStep(3);
              }}
            />
          )}

          {/* ================= STEP 3 ================= */}

          {currentStep === 3 && (
            <Step3KYC
              onBack={() => {
                setCurrentStep(2);
              }}
              onNext={(data) => {
                updateApplicationData({
                  step3: data,
                });

                setCurrentStep(4);
              }}
            />
          )}

          {/* ================= STEP 4 ================= */}

          {currentStep === 4 && (
            <Step4Address
              onBack={() => {
                setCurrentStep(3);
              }}
              onNext={(data) => {
                updateApplicationData({
                  step4: data,
                });

                setCurrentStep(5);
              }}
            />
          )}

          {/* ================= STEP 5 ================= */}

          {currentStep === 5 && (
            <Step5Employment
              onBack={() => {
                setCurrentStep(4);
              }}
              onNext={(data) => {
                updateApplicationData({
                  step5: data,
                });

                setCurrentStep(6);
              }}
            />
          )}

          {/* ================= STEP 6 ================= */}

          {currentStep === 6 && (
            <Step6CoApplicant
              onBack={() => {
                setCurrentStep(5);
              }}
              onNext={(data) => {
                updateApplicationData({
                  step6: data,
                });

                setCurrentStep(7);
              }}
            />
          )}

          {/* ================= STEP 7 ================= */}

          {currentStep === 7 && (
            <Step7Documents
              onBack={() => {
                setCurrentStep(6);
              }}
              onNext={(data) => {
                updateApplicationData({
                  step7: data,
                });

                setCurrentStep(8);
              }}
            />
          )}

          {/* ================= STEP 8 ================= */}

          {currentStep === 8 && (
            <Step8Review
              onBack={() => {
                setCurrentStep(7);
              }}
              onSubmit={() => {
                console.log(
                  "Loan application submitted"
                );
              }}
            />
          )}
        </section>

        {/* =====================================================
            INVALID STEP FALLBACK
        ====================================================== */}

        {currentStep > LOAN_STEPS.length && (
          <div
            style={{
              marginTop: "20px",
              padding: "20px",
              backgroundColor: "#ffffff",
              border: "1px solid #fecaca",
              borderRadius: "10px",
            }}
          >
            <p style={{ color: "#dc2626" }}>
              Invalid application step.
            </p>

            <button
              type="button"
              onClick={() => {
                setCurrentStep(
                  LOAN_STEPS.length
                );
              }}
            >
              Return to Application
            </button>
          </div>
        )}

        {isLastStep &&
          currentStep !== 8 && (
            <p>
              Application completed.
            </p>
          )}
      </div>
    </main>
  );
}

export default LoanApplication;