import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import {
  BeakerIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  InformationCircleIcon,
  ClipboardDocumentListIcon,
} from "@heroicons/react/24/outline";
import {
  RadialBarChart,
  RadialBar,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const SoilAnalysis = ({ location }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("status");
  const [soilData, setSoilData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock soil data - In real app, this would come from soil analysis API
  useEffect(() => {
    setTimeout(() => {
      setSoilData({
        currentStatus: {
          ph: 6.5,
          moisture: 68,
          temperature: 25,
          conductivity: 1.2,
          organicMatter: 3.8,
          overallHealth: 82,
        },
        nutrients: {
          nitrogen: { value: 45, status: "good", optimal: "40-60" },
          phosphorus: { value: 25, status: "low", optimal: "30-50" },
          potassium: { value: 180, status: "high", optimal: "120-160" },
          calcium: { value: 850, status: "good", optimal: "800-1200" },
          magnesium: { value: 120, status: "good", optimal: "100-150" },
          sulfur: { value: 15, status: "good", optimal: "10-20" },
        },
        micronutrients: {
          iron: { value: 4.2, status: "good", unit: "ppm" },
          zinc: { value: 0.8, status: "low", unit: "ppm" },
          manganese: { value: 3.5, status: "good", unit: "ppm" },
          copper: { value: 1.1, status: "good", unit: "ppm" },
          boron: { value: 0.5, status: "good", unit: "ppm" },
        },
        texture: {
          sand: 40,
          silt: 35,
          clay: 25,
          type: "Loam",
        },
        actions: [
          {
            id: 1,
            priority: "high",
            action: "Add Phosphorus Fertilizer",
            description: "Apply phosphorus-rich fertilizer to improve P levels",
            timeline: "1-2 weeks",
          },
          {
            id: 2,
            priority: "medium",
            action: "Reduce Potassium Input",
            description: "Scale back potassium fertilizers in next application",
            timeline: "Next season",
          },
          {
            id: 3,
            priority: "low",
            action: "Monitor Zinc Levels",
            description:
              "Keep track of zinc levels and consider supplementation",
            timeline: "1 month",
          },
        ],
      });
      setLoading(false);
    }, 1000);
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-amber-500 border-t-transparent"></div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "good":
        return "text-green-600 bg-green-50";
      case "low":
        return "text-red-600 bg-red-50";
      case "high":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "good":
        return <CheckCircleIcon className="w-4 h-4" />;
      case "low":
      case "high":
        return <ExclamationTriangleIcon className="w-4 h-4" />;
      default:
        return <InformationCircleIcon className="w-4 h-4" />;
    }
  };

  const healthData = [
    {
      name: "Health Score",
      value: soilData.currentStatus.overallHealth,
      fill:
        soilData.currentStatus.overallHealth > 80
          ? "#10b981"
          : soilData.currentStatus.overallHealth > 60
          ? "#f59e0b"
          : "#ef4444",
    },
  ];

  const textureData = [
    { name: "Sand", value: soilData.texture.sand, fill: "#fbbf24" },
    { name: "Silt", value: soilData.texture.silt, fill: "#8b5cf6" },
    { name: "Clay", value: soilData.texture.clay, fill: "#ef4444" },
  ];

  const nutrientChartData = Object.entries(soilData.nutrients).map(
    ([key, value]) => ({
      name: key.charAt(0).toUpperCase() + key.slice(1),
      value: value.value,
      status: value.status,
    })
  );

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <BeakerIcon className="w-7 h-7 text-amber-500 mr-2" />
          {t("soil_analysis")}
        </h2>
        <div className="text-sm text-gray-600">
          {location?.name === "Current Location"
            ? t("current_location")
            : location?.name || t("current_location")}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        {[
          { id: "status", label: t("current_status"), icon: ChartBarIcon },
          { id: "nutrients", label: t("nutrient_analysis"), icon: BeakerIcon },
          {
            id: "micronutrients",
            label: t("micronutrients"),
            icon: InformationCircleIcon,
          },
          {
            id: "texture",
            label: t("soil_texture"),
            icon: ClipboardDocumentListIcon,
          },
          {
            id: "actions",
            label: t("actions_required"),
            icon: ExclamationTriangleIcon,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors flex items-center justify-center ${
              activeTab === tab.id
                ? "bg-white text-amber-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <tab.icon className="w-4 h-4 mr-1" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Current Status */}
      {activeTab === "status" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {t("overall_health_score")}
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <RadialBarChart
                  cx="50%"
                  cy="50%"
                  innerRadius="60%"
                  outerRadius="90%"
                  data={healthData}
                >
                  <RadialBar
                    dataKey="value"
                    cornerRadius={10}
                    fill={healthData[0].fill}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="text-3xl font-bold text-gray-800 mt-2">
                {soilData.currentStatus.overallHealth}%
              </div>
              <div className="text-sm text-gray-600">
                {t("excellent_health")}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <div className="text-blue-600 mb-2">⚗️</div>
                <div className="text-2xl font-bold text-gray-800">
                  {soilData.currentStatus.ph}
                </div>
                <div className="text-sm text-gray-600">{t("ph_level")}</div>
              </div>
              <div className="bg-green-50 rounded-lg p-4 text-center">
                <div className="text-green-600 mb-2">💧</div>
                <div className="text-2xl font-bold text-gray-800">
                  {soilData.currentStatus.moisture}%
                </div>
                <div className="text-sm text-gray-600">{t("moisture")}</div>
              </div>
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <div className="text-orange-600 mb-2">🌡️</div>
                <div className="text-2xl font-bold text-gray-800">
                  {soilData.currentStatus.temperature}°C
                </div>
                <div className="text-sm text-gray-600">{t("temperature")}</div>
              </div>
              <div className="bg-purple-50 rounded-lg p-4 text-center">
                <div className="text-purple-600 mb-2">⚡</div>
                <div className="text-2xl font-bold text-gray-800">
                  {soilData.currentStatus.conductivity}
                </div>
                <div className="text-sm text-gray-600">{t("ec_dsm")}</div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-amber-800 mb-3">
              {t("organic_matter")}
            </h3>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-3xl font-bold text-amber-600">
                  {soilData.currentStatus.organicMatter}%
                </div>
                <div className="text-sm text-amber-700">
                  {t("good_organic_content")}
                </div>
              </div>
              <div className="text-amber-600">🌱</div>
            </div>
          </div>
        </div>
      )}

      {/* Nutrient Analysis */}
      {activeTab === "nutrients" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {t("primary_nutrients")}
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={nutrientChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(soilData.nutrients).map(([nutrient, data]) => (
              <div
                key={nutrient}
                className={`p-4 rounded-lg border ${getStatusColor(
                  data.status
                )}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold capitalize">{nutrient}</h4>
                  {getStatusIcon(data.status)}
                </div>
                <div className="text-2xl font-bold mb-1">{data.value}</div>
                <div className="text-sm opacity-75">
                  {t("optimal")}: {data.optimal} mg/kg
                </div>
                <div className="text-xs mt-2 capitalize font-medium">
                  {t("status")}: {t(data.status)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Micronutrients */}
      {activeTab === "micronutrients" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(soilData.micronutrients).map(([nutrient, data]) => (
            <div
              key={nutrient}
              className={`p-4 rounded-lg border ${getStatusColor(data.status)}`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold capitalize">{nutrient}</h4>
                {getStatusIcon(data.status)}
              </div>
              <div className="text-2xl font-bold mb-1">
                {data.value} {data.unit}
              </div>
              <div className="text-xs mt-2 capitalize font-medium">
                Status: {data.status}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Soil Texture */}
      {activeTab === "texture" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Soil Composition
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={textureData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {textureData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {t("soil_type")}
                </h3>
                <div className="text-3xl font-bold text-amber-600">
                  {soilData.texture.type}
                </div>
              </div>

              <div className="space-y-3">
                {textureData.map((component) => (
                  <div
                    key={component.name}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center">
                      <div
                        className="w-4 h-4 rounded mr-3"
                        style={{ backgroundColor: component.fill }}
                      ></div>
                      <span className="font-medium">
                        {t(component.name.toLowerCase())}
                      </span>
                    </div>
                    <span className="text-lg font-bold">
                      {component.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              {t("texture_analysis")}
            </h3>
            <p className="text-blue-700 text-sm">
              {t("texture_analysis_desc")}
            </p>
          </div>
        </div>
      )}

      {/* Actions Required */}
      {activeTab === "actions" && (
        <div className="space-y-4">
          {soilData.actions.map((action) => (
            <div
              key={action.id}
              className={`p-4 rounded-lg border-l-4 ${
                action.priority === "high"
                  ? "bg-red-50 border-red-400"
                  : action.priority === "medium"
                  ? "bg-yellow-50 border-yellow-400"
                  : "bg-blue-50 border-blue-400"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-3 ${
                        action.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : action.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {t(action.priority)}
                    </span>
                    <h4 className="font-semibold text-gray-800">
                      {t(action.action.toLowerCase().replace(/ /g, "_"))}
                    </h4>
                  </div>
                  <p className="text-gray-600 text-sm mb-2">
                    {t(action.description.toLowerCase().replace(/ /g, "_"))}
                  </p>
                  <div className="text-xs text-gray-500">
                    {t("timeline")}: {action.timeline}
                  </div>
                </div>
                <ExclamationTriangleIcon
                  className={`w-5 h-5 mt-1 ${
                    action.priority === "high"
                      ? "text-red-500"
                      : action.priority === "medium"
                      ? "text-yellow-500"
                      : "text-blue-500"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SoilAnalysis;
