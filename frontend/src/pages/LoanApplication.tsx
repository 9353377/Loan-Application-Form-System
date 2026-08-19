import StepIndicator from "../components/StepIndicator";
import { LOAN_STEPS } from "../constants/loanSteps";

import Step1LoanDetails from "../forms/Step1LoanDetails";
import Step2PersonalInfo from "../forms/Step2PersonalInfo";
import Step3KYC from "../forms/Step3KYC";

import { useLoanApplication } from "../context/LoanApplicationContext";

function LoanApplication() {
  const {
    currentStep,
    setCurrentStep,
    updateApplicationData,
  } = useLoanApplication();

  const isFirstStep = currentStep === 1;
  const isLastStep =
    currentStep === LOAN_STEPS.length;

  const currentStepInfo =
    LOAN_STEPS[currentStep - 1];

  return (
    <main>
      <h1>Personal Loan Application</h1>

      <StepIndicator currentStep={currentStep} />

      <section>
        {/* STEP 1 */}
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

        {/* STEP 2 */}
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

        {/* STEP 3 */}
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

        {/* STEPS 4–8 */}
        {currentStep > 3 && (
          <>
            <h2>{currentStepInfo.title}</h2>

            <p>
              {currentStepInfo.description}
            </p>

            <p>
              Step {currentStep} of{" "}
              {LOAN_STEPS.length}
            </p>
          </>
        )}
      </section>

      {/* Generic navigation for Steps 4–8 */}
      {currentStep > 3 && (
        <div>
          <button
            type="button"
            onClick={() => {
              if (!isFirstStep) {
                setCurrentStep(
                  currentStep - 1
                );
              }
            }}
            disabled={isFirstStep}
          >
            Back
          </button>

          <button
            type="button"
            onClick={() => {
              if (!isLastStep) {
                setCurrentStep(
                  currentStep + 1
                );
              }
            }}
            disabled={isLastStep}
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}

export default LoanApplication;