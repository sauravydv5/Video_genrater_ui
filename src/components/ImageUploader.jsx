// src/components/ImageUploader.jsx

import React, { useState } from "react";
import axios from "axios";

export default function ImageUploader() {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [previewPath, setPreviewPath] = useState(null);

  const handleChange = (e) => setImage(e.target.files[0]);

  const handleUpload = async () => {
    if (!image) return;
    setLoading(true);
    setStatusMessage("⏳ Uploading image...");

    try {
      const formData = new FormData();
      formData.append("image", image);

      const response = await axios.post(
        "https://promo-video-genretor.onrender.com/upload",
        formData
      );

      const finalPath = response.data?.path || null;

      if (finalPath) {
        setPreviewPath(
          `https://promo-video-genretor.onrender.com/${finalPath}`
        );
        setStatusMessage("✅ Image uploaded and inserted successfully!");
      } else {
        throw new Error("Invalid response path");
      }
    } catch (err) {
      console.error("Upload error:", err);
      setStatusMessage("❌ Upload failed. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-8 p-6 bg-white shadow-xl rounded-xl border border-gray-200">
      <h3 className="text-2xl font-semibold mb-4 text-blue-700">
        📤 Upload Image
      </h3>

      <input
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="w-full text-gray-700 file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-blue-50 file:text-blue-700
          hover:file:bg-blue-100 transition-all duration-200 mb-4"
      />

      <button
        onClick={handleUpload}
        disabled={loading}
        className={`relative group w-full py-3 px-6 text-white font-bold text-lg rounded-lg shadow-md transform transition-transform active:translate-y-1 ${
          loading
            ? "bg-gray-400 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-2xl hover:scale-105"
        }`}
      >
        {loading ? (
          <span className="flex justify-center items-center">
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
            Uploading...
          </span>
        ) : (
          "Upload & Insert"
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

      {previewPath && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold mb-2 text-gray-800">
            🖼️ Inserted Template Preview
          </h4>
          <img
            src={previewPath}
            alt="Inserted Template"
            className="w-full max-w-md rounded-lg shadow-lg border border-gray-300"
          />
        </div>
      )}
    </div>
  );
}
