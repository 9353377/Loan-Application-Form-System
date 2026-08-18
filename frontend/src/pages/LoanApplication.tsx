import { useState } from "react";
import StepIndicator from "../components/StepIndicator";
import { LOAN_STEPS } from "../constants/loanSteps";
import Step1LoanDetails from "../forms/Step1LoanDetails";

function LoanApplication() {
  const [currentStep, setCurrentStep] = useState(1);

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === LOAN_STEPS.length;

  const handleNext = () => {
    if (!isLastStep) {
      setCurrentStep((step) => step + 1);
    }
  };

  const handleBack = () => {
    if (!isFirstStep) {
      setCurrentStep((step) => step - 1);
    }
  };

  const currentStepInfo = LOAN_STEPS[currentStep - 1];

  return (
    <main>
      <h1>Personal Loan Application</h1>

      <StepIndicator currentStep={currentStep} />

      <section>
  {currentStep === 1 ? (
    <Step1LoanDetails
      onNext={(data) => {
        console.log("Step 1 data:", data);
        setCurrentStep(2);
      }}
    />
  ) : (
    <>
      <h2>{currentStepInfo.title}</h2>

      <p>{currentStepInfo.description}</p>

      <p>
        Step {currentStep} of {LOAN_STEPS.length}
      </p>
    </>
  )}
</section>

{currentStep !== 1 && (
  <div>
    <button
      type="button"
      onClick={handleBack}
      disabled={isFirstStep}
    >
      Back
    </button>

    <button
      type="button"
      onClick={handleNext}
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