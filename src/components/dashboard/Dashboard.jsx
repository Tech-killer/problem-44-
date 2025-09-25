import React, { useState } from "react";
import {
  HomeIcon,
  CloudIcon,
  BeakerIcon,
  SparklesIcon,
  ChartBarIcon,
  MapPinIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { useLocation } from "../../context/LocationContext";
import WeatherAnalytics from "./WeatherAnalytics";
import SoilAnalysis from "./SoilAnalysis";
import CropIntelligence from "./CropIntelligence";
import LifecycleAnalytics from "./LifecycleAnalytics";
import { useLanguage } from "../../context/LanguageContext";

const Dashboard = () => {
  const { location, resetLocation } = useLocation();
  const [activeSection, setActiveSection] = useState("weather");
  const { t } = useLanguage();

  const menuItems = [
    {
      id: "weather",
      label: t("weather_analytics"),
      icon: CloudIcon,
      color: "text-blue-600",
    },
    {
      id: "soil",
      label: t("soil_analysis"),
      icon: BeakerIcon,
      color: "text-amber-600",
    },
    {
      id: "crop",
      label: t("crop_intelligence"),
      icon: SparklesIcon,
      color: "text-green-600",
    },
    {
      id: "lifecycle",
      label: t("lifecycle_analytics"),
      icon: ChartBarIcon,
      color: "text-purple-600",
    },
  ];

  const renderActiveSection = () => {
    switch (activeSection) {
      case "weather":
        return <WeatherAnalytics location={location} />;
      case "soil":
        return <SoilAnalysis location={location} />;
      case "crop":
        return <CropIntelligence location={location} />;
      case "lifecycle":
        return <LifecycleAnalytics location={location} />;
      default:
        return <WeatherAnalytics location={location} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-green-100 to-purple-100">
      {/* Header removed, now handled by Header.jsx */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <aside className="lg:w-72">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              <h2 className="text-lg font-semibold text-gray-800 mb-4">
                {t("analytics_modules")}
              </h2>
              <nav className="space-y-2">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center px-4 py-3 text-left rounded-xl transition-all duration-200 shadow-sm border border-transparent ${
                      activeSection === item.id
                        ? "bg-gradient-to-r from-blue-100 to-green-100 text-gray-900 font-semibold border-blue-200 shadow-md"
                        : "text-gray-600 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md"
                    }`}
                  >
                    <item.icon
                      className={`w-5 h-5 mr-3 ${
                        activeSection === item.id
                          ? item.color
                          : "text-gray-400 group-hover:text-blue-600"
                      }`}
                    />
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Location Info Card */}
              <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl shadow">
                <h3 className="font-semibold text-gray-800 mb-2">
                  {t("location_details")}
                </h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <div>
                    📍{" "}
                    {location?.name === "Current Location"
                      ? t("current_location")
                      : location?.name || t("current_location")}
                  </div>
                  {location?.district && <div>🏛️ {location.district}</div>}
                  <div>
                    🌐 {location?.lat?.toFixed(4)}, {location?.lng?.toFixed(4)}
                  </div>
                  <div>📡 {location?.method}</div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{t("weather_status")}</span>
                  <span className="text-green-600 font-medium">
                    {t("good")}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{t("soil_health")}</span>
                  <span className="text-green-600 font-medium">82%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{t("growth_stage")}</span>
                  <span className="text-blue-600 font-medium">
                    {t("vegetative")}
                  </span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
              {renderActiveSection()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
