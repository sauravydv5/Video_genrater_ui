// 📁 File: src/App.jsx
import React, { useState } from "react";
import ImageUploader from "./components/ImageUploader";
import GenerateButton from "./components/GenerateButton";

function App() {
  const [insertedImagePath, setInsertedImagePath] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // 'success' | 'error' | 'info'

  const getAlertStyles = (type) => {
    switch (type) {
      case "success":
        return "bg-green-100 border border-green-300 text-green-800";
      case "error":
        return "bg-red-100 border border-red-300 text-red-800";
      case "info":
        return "bg-blue-100 border border-blue-300 text-blue-800";
      default:
        return "bg-gray-100 border text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-8 md:px-16 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-6 text-center">
          🎥 Vivo Y400 Pro Video Generator
        </h1>

        {message && (
          <div
            className={`p-4 mb-6 rounded-md font-medium text-sm ${getAlertStyles(
              messageType
            )}`}
          >
            {message}
          </div>
        )}

        {/* Image Uploader */}
        <ImageUploader
          onUploadSuccess={(path) => {
            setInsertedImagePath(path);
            setMessage("✅ Image uploaded and inserted successfully");
            setMessageType("success");
          }}
          onError={() => {
            setMessage("❌ Upload failed. Try again.");
            setMessageType("error");
          }}
        />

        {/* Preview Image */}
        {insertedImagePath && (
          <div className="mt-6">
            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              🖼️ Inserted Template Preview
            </h4>
            <img
              src={`http://localhost:4001/${insertedImagePath}`}
              alt="Inserted Template"
              className="w-full max-w-md rounded-lg border shadow mx-auto"
            />
          </div>
        )}

        {/* Generate Button */}
        <GenerateButton
          onStart={() => {
            setMessage("⏳ Generating video...");
            setMessageType("info");
          }}
          onSuccess={(path) => {
            setMessage("🎉 Video generated successfully!");
            setMessageType("success");
          }}
          onError={() => {
            setMessage("❌ Video generation failed.");
            setMessageType("error");
          }}
        />
      </div>
    </div>
  );
}

export default App;
