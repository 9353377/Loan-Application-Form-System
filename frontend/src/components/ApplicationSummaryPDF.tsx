import { useLoanApplication } from "../context/LoanApplicationContext";

type ApplicationSummaryPDFProps = {
  referenceNumber: string;
};

export function ApplicationSummaryPDF({
  referenceNumber,
}: ApplicationSummaryPDFProps) {
  const { applicationData } = useLoanApplication();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto p-4">
      {/* Action Bar (Hidden during PDF print) */}
      <div className="print:hidden flex flex-col sm:flex-row items-center justify-between bg-green-50 border border-green-200 p-4 rounded-lg">
        <div>
          <h2 className="text-lg font-bold text-green-900">
            Application Submitted Successfully!
          </h2>
          <p className="text-sm text-green-700">
            Reference ID: <span className="font-mono font-bold">{referenceNumber}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="mt-3 sm:mt-0 px-4 py-2 bg-blue-600 text-white font-medium text-sm rounded-md hover:bg-blue-700 transition-colors shadow-sm"
        >
          Download / Print PDF
        </button>
      </div>

      {/* Printable Document Container */}
      <div className="bg-white border border-gray-200 p-6 rounded-lg space-y-6 text-gray-800 print:border-none print:p-0">
        <div className="border-b pb-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Loan Application Summary
            </h1>
            <p className="text-xs text-gray-500">
              Submitted on: {new Date().toLocaleDateString()}
            </p>
          </div>
          <div className="text-right">
            <span className="text-xs font-semibold text-gray-500 uppercase block">
              Reference Code
            </span>
            <span className="text-sm font-mono font-bold text-blue-600">
              {referenceNumber}
            </span>
          </div>
        </div>

        {/* Step 1 Details */}
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-gray-700 border-b pb-1">
            1. Loan Requirements
          </h3>
          <div className="grid grid-cols-2 text-xs gap-2 pt-1">
            <p><span className="font-semibold">Type:</span> {applicationData.step1?.loanType || "N/A"}</p>
            <p><span className="font-semibold">Amount:</span> ₹{applicationData.step1?.loanAmount?.toLocaleString() || "N/A"}</p>
            <p><span className="font-semibold">Tenure:</span> {applicationData.step1?.loanTenure} Months</p>
            <p><span className="font-semibold">Purpose:</span> {applicationData.step1?.loanPurpose || "N/A"}</p>
          </div>
        </div>

        {/* Step 2 Details */}
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-gray-700 border-b pb-1">
            2. Personal Details
          </h3>
          <div className="grid grid-cols-2 text-xs gap-2 pt-1">
            <p><span className="font-semibold">Name:</span> {applicationData.step2?.fullName || "N/A"}</p>
            <p><span className="font-semibold">DOB:</span> {applicationData.step2?.dateOfBirth || "N/A"}</p>
            <p><span className="font-semibold">Email:</span> {applicationData.step2?.email || "N/A"}</p>
            <p><span className="font-semibold">Mobile:</span> {applicationData.step2?.mobileNumber || "N/A"}</p>
          </div>
        </div>

        {/* Step 3 Details */}
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-gray-700 border-b pb-1">
            3. Identity Verification
          </h3>
          <div className="grid grid-cols-2 text-xs gap-2 pt-1">
            <p><span className="font-semibold">PAN Status:</span> {applicationData.step3?.panVerified ? "Verified" : "Pending"}</p>
            <p><span className="font-semibold">Aadhaar Status:</span> {applicationData.step3?.aadhaarVerified ? "Verified" : "Pending"}</p>
          </div>
        </div>

        {/* E-Signature Display */}
        {applicationData.step8?.eSignature && (
          <div className="space-y-1 pt-2 border-t">
            <h3 className="text-sm font-bold text-gray-700">Digital Signature</h3>
            <img
              src={applicationData.step8.eSignature}
              alt="Applicant Signature"
              className="h-16 object-contain border p-1 rounded bg-gray-50"
            />
          </div>
        )}
      </div>
    </div>
  );
}