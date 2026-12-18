import { useEffect, useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";

type ESignaturePadProps = {
  onSignatureChange: (signature: string | null) => void;
  initialSignature?: string | null;
};

function ESignaturePad({
  onSignatureChange,
  initialSignature = null,
}: ESignaturePadProps) {
  const signatureRef = useRef<SignatureCanvas | null>(null);

  const [hasSignature, setHasSignature] =
    useState<boolean>(Boolean(initialSignature));

  useEffect(() => {
    if (
      initialSignature &&
      signatureRef.current
    ) {
      signatureRef.current.fromDataURL(
        initialSignature
      );

      setHasSignature(true);
    }
  }, [initialSignature]);

  const handleEnd = () => {
    const canvas = signatureRef.current;

    if (!canvas) {
      return;
    }

    if (canvas.isEmpty()) {
      setHasSignature(false);
      onSignatureChange(null);
      return;
    }

    const signature =
      canvas.toDataURL("image/png");

    setHasSignature(true);
    onSignatureChange(signature);
  };

  const handleClear = () => {
    signatureRef.current?.clear();

    setHasSignature(false);
    onSignatureChange(null);
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "500px",
      }}
    >
      <div
        style={{
          border: "1px solid #cbd5e1",
          borderRadius: "8px",
          backgroundColor: "#ffffff",
          overflow: "hidden",
        }}
      >
        <SignatureCanvas
          ref={signatureRef}
          penColor="#111827"
          canvasProps={{
            width: 500,
            height: 180,
            style: {
              width: "100%",
              height: "180px",
              display: "block",
              cursor: "crosshair",
            },
          }}
          onEnd={handleEnd}
        />
      </div>

      <div
        style={{
          marginTop: "10px",
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button
          type="button"
          onClick={handleClear}
        >
          Clear Signature
        </button>

        {hasSignature && (
          <span
            style={{
              color: "#15803d",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Signature captured ✓
          </span>
        )}
      </div>
    </div>
  );
}

export default ESignaturePad;