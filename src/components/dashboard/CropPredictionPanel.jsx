import React from "react";
import { areas, getPrediction } from "../../data/predictionModel";

const CropPredictionPanel = ({ areaId, cropName, months = 6 }) => {
  // Find cropId by name (assuming name is unique)
  const cropId = cropName ? cropName.toLowerCase() : null;
  const prediction = cropId ? getPrediction(areaId, cropId, months) : null;
  if (!prediction) return null;
  return (
    <div className="bg-white rounded-xl shadow p-4 mt-4">
      <h4 className="text-lg font-bold mb-2 text-gray-800">
        Prediction & Risk Analysis
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 rounded-lg bg-blue-50 shadow">
          <h5 className="font-semibold text-blue-700 mb-2">Weather</h5>
          <div>
            Avg Rainfall: {prediction.weather.avgRainfall.toFixed(1)} mm
          </div>
          <div>Avg Temp: {prediction.weather.avgTemp.toFixed(1)} °C</div>
          <div>
            Risk:{" "}
            <span
              className={
                prediction.weather.risk === "High"
                  ? "text-red-600 font-bold"
                  : "text-green-600 font-bold"
              }
            >
              {prediction.weather.risk}
            </span>
          </div>
        </div>
        <div className="p-4 rounded-lg bg-green-50 shadow">
          <h5 className="font-semibold text-green-700 mb-2">Soil</h5>
          <div>Moisture: {prediction.soil.moisture.toFixed(1)}%</div>
          <div>Fertility: {prediction.soil.fertility.toFixed(1)}%</div>
          <div>
            Risk:{" "}
            <span
              className={
                prediction.soil.risk === "High"
                  ? "text-red-600 font-bold"
                  : prediction.soil.risk === "Medium"
                  ? "text-yellow-600 font-bold"
                  : "text-green-600 font-bold"
              }
            >
              {prediction.soil.risk}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropPredictionPanel;
