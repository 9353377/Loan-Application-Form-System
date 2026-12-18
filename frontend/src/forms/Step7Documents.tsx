import { useState } from "react";

import {
  step7Schema,
  type Step7FormData,
} from "../schemas/step7Schema";

import { DocumentUploader } from "../components/DocumentUploader";

type DocumentData = {
  name: string;
  type: string;
  url: string;
};

type Step7DocumentsProps = {
  onBack: () => void;
  onNext: (data: Step7FormData) => void;
};

function Step7Documents({
  onBack,
  onNext,
}: Step7DocumentsProps) {
  const [documents, setDocuments] =
    useState<Step7FormData>({
      salarySlip: null,
      bankStatement: null,
      addressProof: null,
      incomeProof: null,
      additionalDocument: null,
    });

  const [errors, setErrors] = useState<
    Record<string, string>
  >({});

  const [isSaving, setIsSaving] =
    useState(false);

  const updateDocument = (
    field: keyof Step7FormData,
    file: DocumentData | null
  ) => {
    setDocuments((previous) => ({
      ...previous,
      [field]: file,
    }));

    setErrors((previous) => {
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const submitForm = async () => {
    setIsSaving(true);

    const result =
      step7Schema.safeParse(documents);

    if (!result.success) {
      const nextErrors: Record<
        string,
        string
      > = {};

      result.error.issues.forEach((issue) => {
        const field = issue.path[0];

        if (typeof field === "string") {
          nextErrors[field] = issue.message;
        }
      });

      setErrors(nextErrors);
      setIsSaving(false);
      return;
    }

    setErrors({});

    onNext(result.data);

    setIsSaving(false);
  };

  return (
    <section>
      <h2>Step 7: Document Upload</h2>

      <p>
        Upload the required documents to
        continue your loan application.
      </p>

      <p>
        <strong>Maximum file size:</strong>{" "}
        5 MB
      </p>

      <p>
        <strong>Accepted formats:</strong>{" "}
        PDF, JPG, JPEG, PNG
      </p>

      <div className="space-y-6">
        {/* Salary Slip */}

        <div>
          <DocumentUploader
            label="Salary Slip *"
            accept=".pdf,.jpg,.jpeg,.png"
            maxSizeMB={1}
            existingFileUrl={
              documents.salarySlip?.url
            }
            onFileSelect={(file) =>
              updateDocument(
                "salarySlip",
                file
              )
            }
          />

          {errors.salarySlip && (
            <p role="alert">
              {errors.salarySlip}
            </p>
          )}
        </div>

        {/* Bank Statement */}

        <div>
          <DocumentUploader
            label="Bank Statement *"
            accept=".pdf,.jpg,.jpeg,.png"
            maxSizeMB={1}
            existingFileUrl={
              documents.bankStatement?.url
            }
            onFileSelect={(file) =>
              updateDocument(
                "bankStatement",
                file
              )
            }
          />

          {errors.bankStatement && (
            <p role="alert">
              {errors.bankStatement}
            </p>
          )}
        </div>

        {/* Address Proof */}

        <div>
          <DocumentUploader
            label="Address Proof *"
            accept=".pdf,.jpg,.jpeg,.png"
            maxSizeMB={1}
            existingFileUrl={
              documents.addressProof?.url
            }
            onFileSelect={(file) =>
              updateDocument(
                "addressProof",
                file
              )
            }
          />

          {errors.addressProof && (
            <p role="alert">
              {errors.addressProof}
            </p>
          )}
        </div>

        {/* Income Proof */}

        <div>
          <DocumentUploader
            label="Income Proof *"
            accept=".pdf,.jpg,.jpeg,.png"
            maxSizeMB={1}
            existingFileUrl={
              documents.incomeProof?.url
            }
            onFileSelect={(file) =>
              updateDocument(
                "incomeProof",
                file
              )
            }
          />

          {errors.incomeProof && (
            <p role="alert">
              {errors.incomeProof}
            </p>
          )}
        </div>

        {/* Additional Document */}

        <div>
          <DocumentUploader
            label="Additional Document"
            accept=".pdf,.jpg,.jpeg,.png"
            maxSizeMB={1}
            existingFileUrl={
              documents.additionalDocument?.url
            }
            onFileSelect={(file) =>
              updateDocument(
                "additionalDocument",
                file
              )
            }
          />

          {errors.additionalDocument && (
            <p role="alert">
              {errors.additionalDocument}
            </p>
          )}
        </div>
      </div>

      <br />

      <div>
        <button
          type="button"
          onClick={onBack}
          disabled={isSaving}
        >
          Back
        </button>

        {" "}

        <button
          type="button"
          onClick={submitForm}
          disabled={isSaving}
        >
          {isSaving
            ? "Saving..."
            : "Save & Continue"}
        </button>
      </div>
    </section>
  );
}

export default Step7Documents;