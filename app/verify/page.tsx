"use client";

import { useState, useRef } from "react";
import Webcam from "react-webcam";

export default function VerifyPage() {
  const [useCamera, setUseCamera] = useState(false);
  const [selfie, setSelfie] = useState<File | null>(null);
  const [idImage, setIdImage] = useState<File | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const webcamRef = useRef<Webcam>(null);

  // Capture photo from webcam
  const capturePhoto = () => {
    if (!webcamRef.current) {
      setMessage("Camera not ready yet");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      setMessage("Could not capture image. Try again.");
      return;
    }

    setMessage("Selfie captured successfully!");

    // Convert base64 → File
    const byteString = atob(imageSrc*.split(",")[1]);
    const mimeString = imageSrc.split(",")[0].split(":")[1].split(";")[0];
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);
    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }
    const blob = new Blob([ab], { type: mimeString });
    const file = new File([blob], "selfie.jpg", { type: mimeString });
    setSelfie(file);
  };

  // Submit both images
  const handleSubmit = async () => {
    if (!selfie || !idImage) {
      setMessage("Please upload or take both photos.");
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
      setMessage(data.message || "Verification complete.");
    } catch (err) {
      setMessage("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        maxWidth: "480px",
        margin: "40px auto",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Identity Verification</h1>
      <p>Take or upload a selfie and a photo of your ID to verify your identity.</p>

      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => setUseCamera(!useCamera)}
          style={{
            marginBottom: "15px",
            backgroundColor: "#0070f3",
            color: "white",
            border: "none",
            padding: "8px 12px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          {useCamera ? "Use File Upload Instead" : "Use Camera Instead"}
        </button>

        {useCamera ? (
          <div>
            <Webcam
              audio={false}
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              width={320}
              height={240}
              videoConstraints={{ facingMode: "user" }}
              style={{ borderRadius: "8px", marginBottom: "10px" }}
            />
            <button
              onClick={capturePhoto}
              style={{
                backgroundColor: "#10b981",
                color: "white",
                padding: "8px 12px",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Capture Selfie
            </button>
          </div>
        ) : (
          <div>
            <label
              htmlFor="selfie"
              style={{ display: "block", marginBottom: "8px" }}
            >
              Selfie:
            </label>
            <input
              id="selfie"
              type="file"
              accept="image/*"
              onChange={(e) => setSelfie(e.target.files?.[0] || null)}
            />
          </div>
        )}
      </div>

      <div style={{ marginTop: "20px" }}>
        <label
          htmlFor="idImage"
          style={{ display: "block", marginBottom: "8px" }}
        >
          Photo of ID:
        </label>
        <input
          id="idImage"
          type="file"
          accept="image/*"
          onChange={(e) => setIdImage(e.target.files?.[0] || null)}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          marginTop: "25px",
          padding: "10px 20px",
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
        }}
      >
        {loading ? "Verifying..." : "Submit"}
      </button>

      <p style={{ marginTop: "20px", color: "#333" }}>{message}</p>
    </main>
  );
}
