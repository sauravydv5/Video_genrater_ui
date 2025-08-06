// src/components/GenerateButton.jsx
import React, { useState } from "react";
import axios from "axios";

export default function GenerateButton() {
  const [videoPath, setVideoPath] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    setStatusMessage("⏳ Generating video...");

    try {
      const response = await axios.post(
        "https://promo-video-genretor.onrender.com/generate-video"
      );
      setVideoPath(response.data.video);
      setStatusMessage("✅ Video generated successfully!");
    } catch (error) {
      console.error("Video generation failed:", error);
      setStatusMessage("❌ Video generation failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 text-center">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className={`relative inline-flex items-center justify-center px-6 py-3 text-lg font-semibold text-white rounded-lg transition-transform duration-200 shadow-lg ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 active:scale-95"
        }`}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-5 w-5 mr-2 text-white"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              ></path>
            </svg>
            Generating...
          </>
        ) : (
          "🎬 Generate Video"
        )}
      </button>

      {statusMessage && (
        <p
          className={`mt-4 font-medium ${
            statusMessage.includes("✅")
              ? "text-green-600"
              : statusMessage.includes("❌")
              ? "text-red-600"
              : "text-gray-700"
          }`}
        >
          {statusMessage}
        </p>
      )}

      {videoPath && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold mb-2 text-gray-800">
            📥 Final Video
          </h4>
          <video
            controls
            className="w-full max-w-lg rounded-lg shadow-md mx-auto"
            src={`https://promo-video-genretor.onrender.com/${videoPath}`}
          />

          <div className="mt-4">
            <a
              href={`https://promo-video-genretor.onrender.com/${videoPath}`}
              download
              className="inline-block px-5 py-2.5 text-white font-semibold bg-blue-600 hover:bg-blue-700 transition rounded-md shadow"
            >
              ⬇️ Download Video
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
