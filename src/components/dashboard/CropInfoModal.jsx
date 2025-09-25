import React from "react";

const CropInfoModal = ({ open, onClose, crop, location }) => {
  if (!open || !crop) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-red-600 text-xl font-bold"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold text-green-700 mb-2">{crop.name}</h2>
        <div className="mb-2 text-gray-700">
          Season: <span className="font-semibold">{crop.season}</span>
        </div>
        <div className="mb-2 text-gray-700">
          Suitability:{" "}
          <span className="font-semibold">{crop.suitability}%</span>
        </div>
        <div className="mb-2 text-gray-700">
          Location:{" "}
          <span className="font-semibold">{location?.name || "Unknown"}</span>
        </div>
        <div className="mb-4 text-gray-700">
          This crop is recommended for your area based on soil and weather
          conditions.
        </div>
      </div>
    </div>
  );
};

export default CropInfoModal;
