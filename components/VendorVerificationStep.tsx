"use client";

import { useState, useRef } from "react";
import Webcam from "react-webcam";

export function VendorVerificationStep({
  onVerified,
}: {
  onVerified: () => void;
}) {
  const [useCamera, setUseCamera] = useState(false);
  const [selfie, setSelfie] = useState<File | null>(null);
  const [idImage, setIdImage] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const webcamRef = useRef<Webcam>(null);

  // Capture a selfie from the webcam
  const capturePhoto = () => {
    const imageSrc = webcamRef.current?.getScreenshot();
    if (!imageSrc) {
      setMessage("Could not capture image.");
      return;
    }

    // Convert base64 image to File
    const byteString = atob(imageSrc.split(",")[1]);
    const mimeString = imageSrc.split(",")[0].split(":")[1].split(";")[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) ia[i] = byteString.charCodeAt(i);
    const blob = new Blob([ab], { type: mimeString });
    const file = new File([blob], "selfie.jpg", { type: mimeString });

    setSelfie(file);
    setMessage("Image captured.");
  };

  // Handle form submission (upload and verify)
  const handleSubmit = async () => {
    if (!selfie || !idImage) {
      setMessage("Upload or capture both photos first.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("selfie", selfie);
      formData.append("idImage", idImage);

      const res = await fetch("/api/verify-face", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setMessage(data.message);

      if (data.ok) {
        // Brief delay before redirect
        setTimeout(() => onVerified(), 1000);
      }
    } catch {
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  // Render UI
  return (
    <div className="flex flex-col items-center gap-5 text-center">
      <p className="text-sm text-gray-600 dark:text-gray-300">
        Please take or upload a selfie and a photo of your ID.
      </p>

      <button
        onClick={() => setUseCamera(!useCamera)}
        className="
          bg-[#7492b4] hover:bg-[#5f7a99]
          text-white font-medium
          px-4 py-2 rounded-lg shadow-sm
          transition-colors
        "
      >
        {useCamera ? "Use File Upload Instead" : "Use Camera Instead"}
      </button>

      {useCamera ? (
        <div className="flex flex-col items-center space-y-3">
          <Webcam
            audio={false}
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            width={320}
            height={240}
            videoConstraints={{ facingMode: "user" }}
            className="rounded-lg border border-[#7492b4]/40 shadow-sm"
          />
          <button
            onClick={capturePhoto}
            className="
              bg-green-600 hover:bg-green-700
              text-white px-4 py-2 rounded-lg
              transition-colors
            "
          >
            Capture Selfie
          </button>

          {selfie && (
            <p className="text-sm text-[#2c7a2c] mt-1 font-medium">
              Image captured.
            </p>
          )}
        </div>
      ) : (
        <div className="space-y-2 w-full">
          <label className="block font-medium text-[#7492b4] text-left">
            Selfie:
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setSelfie(e.target.files?.[0] || null)}
            className="
              block w-full border border-[#7492b4]/40 rounded-md
              p-2 bg-white text-sm
              dark:bg-[#2b394a] dark:border-[#7492b4]/50
            "
          />
        </div>
      )}

      <div className="space-y-2 w-full">
        <label className="block font-medium text-[#7492b4] text-left">
          Photo of ID:
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setIdImage(e.target.files?.[0] || null)}
          className="
            block w-full border border-[#7492b4]/40 rounded-md
            p-2 bg-white text-sm
            dark:bg-[#2b394a] dark:border-[#7492b4]/50
          "
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className={`
          w-full mt-4 py-2 rounded-lg text-white font-medium
          transition-colors shadow-sm
          ${loading ? "bg-gray-400" : "bg-[#7492b4] hover:bg-[#5f7a99]"}
        `}
      >
        {loading ? "Verifying..." : "Submit"}
      </button>

      <p
        className="mt-2 text-sm font-medium"
        style={{
          color: message.includes("passed") ? "#2c7a2c" : "#b44a4a",
        }}
      >
        {message}
      </p>
    </div>
  );
}
