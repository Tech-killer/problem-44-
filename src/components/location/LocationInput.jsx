import React, { useState } from "react";
import {
  MapPinIcon,
  GlobeAltIcon,
  PencilIcon,
} from "@heroicons/react/24/outline";
import { odishaCities } from "../../data/odishaCities";
import { useLocation } from "../../context/LocationContext";
import { useLanguage } from "../../context/LanguageContext";

const LocationInput = () => {
  const { updateLocation } = useLocation();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("gps");
  const [manualCoords, setManualCoords] = useState({ lat: "", lng: "" });
  const [selectedCity, setSelectedCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGPSLocation = async () => {
    setLoading(true);
    setError("");

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by this browser.");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const locationData = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          method: "GPS",
          name: t("current_location"),
        };
        updateLocation(locationData);
        setLoading(false);
      },
      (error) => {
        setError("Unable to retrieve your location. Please try manual entry.");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualCoords.lat || !manualCoords.lng) {
      setError("Please enter both latitude and longitude.");
      return;
    }

    const lat = parseFloat(manualCoords.lat);
    const lng = parseFloat(manualCoords.lng);

    if (
      isNaN(lat) ||
      isNaN(lng) ||
      lat < -90 ||
      lat > 90 ||
      lng < -180 ||
      lng > 180
    ) {
      setError("Please enter valid coordinates.");
      return;
    }

    const locationData = {
      lat,
      lng,
      method: "Manual",
      name: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
    };
    updateLocation(locationData);
  };

  const handleCitySelect = (e) => {
    const cityName = e.target.value;
    setSelectedCity(cityName);

    if (cityName) {
      const city = odishaCities.find((c) => c.name === cityName);
      if (city) {
        const locationData = {
          lat: city.lat,
          lng: city.lng,
          method: "City Selection",
          name: city.name,
          district: city.district,
        };
        updateLocation(locationData);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <MapPinIcon className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {t("set_your_location")}
          </h1>
          <p className="text-gray-600">{t("choose_location_method")}</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-6">
            <p className="text-red-700 text-sm">{error}</p>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setActiveTab("gps")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === "gps"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <GlobeAltIcon className="w-4 h-4 inline mr-1" />
            {t("gps")}
          </button>
          <button
            onClick={() => setActiveTab("manual")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === "manual"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <PencilIcon className="w-4 h-4 inline mr-1" />
            {t("manual")}
          </button>
          <button
            onClick={() => setActiveTab("city")}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
              activeTab === "city"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <MapPinIcon className="w-4 h-4 inline mr-1" />
            {t("city")}
          </button>
        </div>

        {/* GPS Tab */}
        {activeTab === "gps" && (
          <div className="space-y-4">
            <p className="text-gray-600 text-sm text-center">
              {t("gps_detect_instruction")}
            </p>
            <button
              onClick={handleGPSLocation}
              disabled={loading}
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent mr-2"></div>
                  {t("detecting_location")}
                </div>
              ) : (
                t("detect_my_location")
              )}
            </button>
          </div>
        )}

        {/* Manual Tab */}
        {activeTab === "manual" && (
          <form onSubmit={handleManualSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Latitude
              </label>
              <input
                type="number"
                step="any"
                value={manualCoords.lat}
                onChange={(e) =>
                  setManualCoords((prev) => ({ ...prev, lat: e.target.value }))
                }
                placeholder="e.g., 20.2961"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Longitude
              </label>
              <input
                type="number"
                step="any"
                value={manualCoords.lng}
                onChange={(e) =>
                  setManualCoords((prev) => ({ ...prev, lng: e.target.value }))
                }
                placeholder="e.g., 85.8245"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
            >
              Set Location
            </button>
          </form>
        )}

        {/* City Tab */}
        {activeTab === "city" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select a city in Odisha
              </label>
              <select
                value={selectedCity}
                onChange={handleCitySelect}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="">Choose a city...</option>
                {odishaCities.map((city) => (
                  <option key={city.name} value={city.name}>
                    {city.name} ({city.district})
                  </option>
                ))}
              </select>
            </div>
            <p className="text-xs text-gray-500 text-center">
              Select from predefined coordinates of major cities in Odisha
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocationInput;
