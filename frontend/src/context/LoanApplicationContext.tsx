import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { Step5FormData } from "../schemas/step5Schema";
import type { Step6FormData } from "../schemas/step6Schema";
import type { Step7FormData } from "../schemas/step7Schema";
import { secureStorage } from "../utils/secureStorage";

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

  step4?: {
    currentAddressLine1: string;
    currentAddressLine2: string;
    currentPinCode: string;
    currentCity: string;
    currentState: string;
    residenceType: "Owned" | "Rented" | "Company" | "Family";
    rentAmount?: number;
    yearsAtCurrentAddress: number;
    sameAsPermanentAddress: boolean;
    previousAddress?: {
      previousAddressLine1: string;
      previousAddressLine2: string;
      previousPinCode: string;
      previousCity: string;
      previousState: string;
    };
    permanentAddress?: {
      permanentAddressLine1: string;
      permanentAddressLine2: string;
      permanentPinCode: string;
      permanentCity: string;
      permanentState: string;
    };
  };

  step5?: Step5FormData;
  step6?: Step6FormData;
  step7?: Step7FormData;

  step8?: {
    consentDeclaration: boolean;
    termsAccepted: boolean;
    eSignature?: string | null;
  };
};

type DraftStoragePayload = {
  currentStep: number;
  applicationData: LoanApplicationData;
  lastSavedAt: number;
};

type LoanApplicationContextType = {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  applicationData: LoanApplicationData;
  updateApplicationData: (data: Partial<LoanApplicationData>) => void;
  saveDraft: () => void;
  loadDraft: () => boolean;
  clearDraft: () => void;
  isDraftAvailable: boolean;
  lastSavedAt: number | null;
};

const STORAGE_KEY = "LOAN_APPLICATION_DRAFT_V1";
const EXPIRATION_TIME_MS = 72 * 60 * 60 * 1000; // 72 hours

const LoanApplicationContext = createContext<
  LoanApplicationContextType | undefined
>(undefined);

type LoanApplicationProviderProps = {
  children: ReactNode;
};

export function LoanApplicationProvider({
  children,
}: LoanApplicationProviderProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [applicationData, setApplicationData] = useState<LoanApplicationData>({});
  const [lastSavedAt, setLastSavedAt] = useState<number | null>(null);
  const [isDraftAvailable, setIsDraftAvailable] = useState<boolean>(false);

  const getValidSavedPayload = (): DraftStoragePayload | null => {
    const payload = secureStorage.getItem<DraftStoragePayload>(STORAGE_KEY);
    if (!payload) return null;

    const currentTime = Date.now();
    if (currentTime - payload.lastSavedAt > EXPIRATION_TIME_MS) {
      secureStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return payload;
  };

  useEffect(() => {
    const validPayload = getValidSavedPayload();
    if (validPayload) {
      setIsDraftAvailable(true);
      setLastSavedAt(validPayload.lastSavedAt);
    }
  }, []);

  useEffect(() => {
    if (Object.keys(applicationData).length === 0 && currentStep === 1) {
      return;
    }

    const timestamp = Date.now();
    const payload: DraftStoragePayload = {
      currentStep,
      applicationData,
      lastSavedAt: timestamp,
    };

    secureStorage.setItem(STORAGE_KEY, payload);
    setLastSavedAt(timestamp);
    setIsDraftAvailable(true);
  }, [applicationData, currentStep]);

  const updateApplicationData = (data: Partial<LoanApplicationData>) => {
    setApplicationData((previousData) => ({
      ...previousData,
      ...data,
    }));
  };

  const saveDraft = () => {
    const timestamp = Date.now();
    const payload: DraftStoragePayload = {
      currentStep,
      applicationData,
      lastSavedAt: timestamp,
    };
    secureStorage.setItem(STORAGE_KEY, payload);
    setLastSavedAt(timestamp);
    setIsDraftAvailable(true);
  };

  const loadDraft = (): boolean => {
    const validPayload = getValidSavedPayload();
    if (validPayload) {
      setCurrentStep(validPayload.currentStep);
      setApplicationData(validPayload.applicationData);
      setLastSavedAt(validPayload.lastSavedAt);
      return true;
    }
    setIsDraftAvailable(false);
    return false;
  };

  const clearDraft = () => {
    secureStorage.removeItem(STORAGE_KEY);
    setApplicationData({});
    setCurrentStep(1);
    setLastSavedAt(null);
    setIsDraftAvailable(false);
  };

  return (
    <LoanApplicationContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        applicationData,
        updateApplicationData,
        saveDraft,
        loadDraft,
        clearDraft,
        isDraftAvailable,
        lastSavedAt,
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