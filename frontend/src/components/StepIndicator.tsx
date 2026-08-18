import { LOAN_STEPS } from "../constants/loanSteps";

type StepIndicatorProps = {
  currentStep: number;
};

function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <div>
      {LOAN_STEPS.map((step) => (
        <div key={step.id}>
          <strong>
            {step.id}. {step.title}
          </strong>

          {currentStep === step.id && (
            <span> — Current step</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default StepIndicator;