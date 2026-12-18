import { useState, useRef, type ChangeEvent } from "react";
import imageCompression from "browser-image-compression";

type DocumentUploaderProps = {
  label: string;
  accept?: string;
  maxSizeMB?: number;
  onFileSelect: (fileData: { name: string; type: string; url: string } | null) => void;
  existingFileUrl?: string | null;
};

export function DocumentUploader({
  label,
  accept = "image/*,application/pdf",
  maxSizeMB = 1,
  onFileSelect,
  existingFileUrl = null,
}: DocumentUploaderProps) {
  const [filePreview, setFilePreview] = useState<string | null>(existingFileUrl);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileType, setFileType] = useState<string | null>(null);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsCompressing(true);

    try {
      let processedFile: File | Blob = file;

      // Compress images before generating preview/payload
      if (file.type.startsWith("image/")) {
        const options = {
          maxSizeMB: maxSizeMB,
          maxWidthOrHeight: 1200,
          useWebWorker: true,
        };
        processedFile = await imageCompression(file, options);
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Url = reader.result as string;
        setFilePreview(base64Url);
        setFileName(file.name);
        setFileType(file.type);

        onFileSelect({
          name: file.name,
          type: file.type,
          url: base64Url,
        });
      };
      reader.readAsDataURL(processedFile);
    } catch (error) {
      console.error("Error compressing file:", error);
    } finally {
      setIsCompressing(false);
    }
  };

  const handleRemove = () => {
    setFilePreview(null);
    setFileName(null);
    setFileType(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onFileSelect(null);
  };

  return (
    <div className="w-full space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>

      <div className="flex items-center gap-3">
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />

        {isCompressing && (
          <span className="text-xs text-amber-600 animate-pulse font-medium whitespace-nowrap">
            Compressing...
          </span>
        )}
      </div>

      {filePreview && (
        <div className="mt-3 p-3 border rounded-lg bg-gray-50 flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            {fileType?.startsWith("image/") || filePreview.startsWith("data:image") ? (
              <img
                src={filePreview}
                alt="Document preview"
                className="w-12 h-12 object-cover rounded border"
              />
            ) : (
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded flex items-center justify-center font-bold text-xs">
                PDF
              </div>
            )}
            <div className="truncate">
              <p className="text-xs font-medium text-gray-800 truncate">
                {fileName || "Uploaded Document"}
              </p>
              <a
                href={filePreview}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-blue-600 underline"
              >
                View full document
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleRemove}
            className="text-xs text-red-600 hover:text-red-800 font-medium px-2 py-1"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
}