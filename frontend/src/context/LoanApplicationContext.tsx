import {
    createContext,
    useContext,
    useState,
    type ReactNode,
  } from "react";
  
  export type LoanApplicationData = {
    step1?: {
      loanType: "Personal" | "Home" | "Business";
      loanAmount: number;
      loanTenure: number;
      loanPurpose: string;
      referralCode: string;
    };
  
    step2?: {
      fullName: string;
      dateOfBirth: string;
      gender: "Male" | "Female" | "Other";
      maritalStatus: string;
      fatherName: string;
      motherName: string;
      email: string;
      mobileNumber: string;
      alternateMobile: string;
    };
  
    step3?: {
      panNumber: string;
      aadhaarNumber: string;
      aadhaarConsent: boolean;
      voterId: string;
      passport: string;
      panVerified: boolean;
      aadhaarVerified: boolean;
    };
  };
  
  type LoanApplicationContextValue = {
    currentStep: number;
    setCurrentStep: (step: number) => void;
  
    applicationData: LoanApplicationData;
  
    updateApplicationData: (
      data: Partial<LoanApplicationData>
    ) => void;
  };
  
  const LoanApplicationContext =
    createContext<LoanApplicationContextValue | null>(null);
  
  export function LoanApplicationProvider({
    children,
  }: {
    children: ReactNode;
  }) {
    const [currentStep, setCurrentStep] = useState(1);
  
    const [applicationData, setApplicationData] =
      useState<LoanApplicationData>({});
  
    const updateApplicationData = (
      data: Partial<LoanApplicationData>
    ) => {
      setApplicationData((previous) => ({
        ...previous,
        ...data,
      }));
    };
  
    return (
      <LoanApplicationContext.Provider
        value={{
          currentStep,
          setCurrentStep,
          applicationData,
          updateApplicationData,
        }}
      >
        {children}
      </LoanApplicationContext.Provider>
    );
  }
  
  export function useLoanApplication() {
    const context = useContext(LoanApplicationContext);
  
    if (!context) {
      throw new Error(
        "useLoanApplication must be used inside LoanApplicationProvider"
      );
    }
  
    return context;
  }