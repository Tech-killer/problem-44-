import React, { useState, useEffect } from "react";
import CropInfoModal from "./CropInfoModal";
import { useLanguage } from "../../context/LanguageContext";
import {
  SparklesIcon,
  BugAntIcon,
  ShieldCheckIcon,
  TrophyIcon,
  LightBulbIcon,
  PlusIcon,
  CloudIcon,
  BeakerIcon,
} from "@heroicons/react/24/outline";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const CropIntelligence = ({ location }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("selection");
  const [selectedCrop, setSelectedCrop] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [cropData, setCropData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock crop data - In real app, this would come from agricultural APIs
  useEffect(() => {
    setTimeout(() => {
      setCropData({
        availableCrops: [
          {
            id: "rice",
            name: "Rice",
            season: "Kharif",
            suitability: 95,
            icon: "🌾",
          },
          {
            id: "wheat",
            name: "Wheat",
            season: "Rabi",
            suitability: 78,
            icon: "🌾",
          },
          {
            id: "maize",
            name: "Maize",
            season: "Kharif",
            suitability: 88,
            icon: "🌽",
          },
          {
            id: "sugarcane",
            name: "Sugarcane",
            season: "Annual",
            suitability: 85,
            icon: "🎋",
          },
          {
            id: "cotton",
            name: "Cotton",
            season: "Kharif",
            suitability: 72,
            icon: "🌿",
          },
          {
            id: "groundnut",
            name: "Groundnut",
            season: "Kharif",
            suitability: 82,
            icon: "🥜",
          },
          {
            id: "turmeric",
            name: "Turmeric",
            season: "Annual",
            suitability: 90,
            icon: "🟡",
          },
          {
            id: "ginger",
            name: "Ginger",
            season: "Annual",
            suitability: 86,
            icon: "🫚",
          },
        ],
        diseases: {
          current: [
            {
              name: "Leaf Blight",
              probability: 25,
              severity: "Medium",
              symptoms: ["Brown spots on leaves", "Yellowing edges"],
              prevention: "Apply fungicide spray, ensure proper drainage",
            },
            {
              name: "Root Rot",
              probability: 15,
              severity: "Low",
              symptoms: ["Wilting plants", "Dark root discoloration"],
              prevention: "Improve soil drainage, reduce watering frequency",
            },
          ],
          forecast: Array.from({ length: 7 }, (_, i) => ({
            day: i + 1,
            blightRisk: 20 + Math.random() * 30,
            rotRisk: 10 + Math.random() * 20,
            overallRisk: 15 + Math.random() * 25,
          })),
        },
        pestRisk: {
          current: "Medium",
          risks: [
            {
              pest: "Aphids",
              risk: 35,
              damage: "Sap feeding",
              control: "Neem oil spray",
            },
            {
              pest: "Caterpillars",
              risk: 45,
              damage: "Leaf damage",
              control: "BT spray application",
            },
            {
              pest: "Thrips",
              risk: 20,
              damage: "Silvering of leaves",
              control: "Blue sticky traps",
            },
          ],
          forecast: Array.from({ length: 30 }, (_, i) => ({
            day: i + 1,
            risk: 30 + Math.sin(i / 5) * 15 + Math.random() * 10,
          })),
        },
        yieldForecast: {
          predicted: 4.2,
          unit: "tons/hectare",
          confidence: 87,
          factors: [
            { factor: "Weather Conditions", impact: 85, status: "positive" },
            { factor: "Soil Health", impact: 82, status: "positive" },
            { factor: "Disease Pressure", impact: 25, status: "negative" },
            { factor: "Pest Pressure", impact: 35, status: "negative" },
          ],
          historical: Array.from({ length: 5 }, (_, i) => ({
            year: 2020 + i,
            yield: 3.5 + Math.random() * 1.2,
          })),
        },
        recommendations: [
          {
            id: 1,
            category: "Fertilization",
            title: "Apply Nitrogen Fertilizer",
            description:
              "Apply 40kg/ha of nitrogen fertilizer during vegetative stage",
            timing: "Next 7 days",
            priority: "high",
          },
          {
            id: 2,
            category: "Irrigation",
            title: "Adjust Watering Schedule",
            description: "Reduce irrigation frequency to prevent waterlogging",
            timing: "Immediate",
            priority: "medium",
          },
          {
            id: 3,
            category: "Pest Control",
            title: "Monitor for Caterpillars",
            description:
              "Inspect crops daily for caterpillar presence and damage",
            timing: "Daily",
            priority: "medium",
          },
        ],
      });
      setLoading(false);
    }, 1000);
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-green-500 border-t-transparent"></div>
      </div>
    );
  }

  const getSuitabilityColor = (suitability) => {
    if (suitability >= 85) return "text-green-600 bg-green-50";
    if (suitability >= 70) return "text-yellow-600 bg-yellow-50";
    return "text-red-600 bg-red-50";
  };

  const getRiskColor = (risk) => {
    if (risk >= 40) return "text-red-600 bg-red-50";
    if (risk >= 25) return "text-yellow-600 bg-yellow-50";
    return "text-green-600 bg-green-50";
  };

  const riskColors = ["#ef4444", "#f59e0b", "#10b981"];

  // Calculate overall success rate based on crop-specific factors for Odisha region
  const calculateSuccessRate = (crop) => {
    if (!crop || !location) return 0;
    
    // Realistic success rates for different crops in Odisha
    const cropSuccessRates = {
      'rice': 88,      // Rice is highly suitable for Odisha
      'wheat': 65,     // Less suitable due to climate
      'maize': 78,     // Good for kharif season
      'sugarcane': 82, // Suitable for coastal areas
      'cotton': 71,    // Moderate suitability
      'groundnut': 75, // Good oilseed crop
      'turmeric': 85,  // Traditional spice crop
      'ginger': 79     // Good commercial crop
    };
    
    return cropSuccessRates[crop.id] || crop.suitability;
  };

  const getSuccessColor = (rate) => {
    if (rate >= 80) return "text-green-600 bg-green-100";
    if (rate >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  const tabItems = [
    { id: "selection", label: "Crop Selection", icon: SparklesIcon },
    { id: "diseases", label: "Disease Risk", icon: BugAntIcon },
    { id: "pests", label: "Pest Risk", icon: ShieldCheckIcon },
    { id: "yield", label: "Yield Forecast", icon: TrophyIcon },
    { id: "recommendations", label: "Recommendations", icon: LightBulbIcon }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* Navigation Bar */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8 overflow-x-auto">
          {tabItems.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.id
                  ? "border-green-500 text-green-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <tab.icon className="w-5 h-5 mr-2" />
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Crop Selection */}
      {activeTab === "selection" && (
        <div className="space-y-6">
          <div className="text-center mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {t("recommended_crops")}
            </h3>
            <p className="text-gray-600 text-sm">
              {t("recommended_crops_desc")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cropData.availableCrops.map((crop) => {
              const successRate = calculateSuccessRate(crop);
              
              // Realistic weather scores for different crops in Odisha
              const cropWeatherScores = {
                'rice': 92, 'wheat': 68, 'maize': 85, 'sugarcane': 88,
                'cotton': 74, 'groundnut': 81, 'turmeric': 89, 'ginger': 83
              };
              
              // Realistic soil scores for Odisha region
              const cropSoilScores = {
                'rice': 87, 'wheat': 72, 'maize': 79, 'sugarcane': 84,
                'cotton': 76, 'groundnut': 78, 'turmeric': 91, 'ginger': 85
              };
              
              // Realistic risk scores (lower is better)
              const cropRiskScores = {
                'rice': 18, 'wheat': 28, 'maize': 22, 'sugarcane': 25,
                'cotton': 32, 'groundnut': 24, 'turmeric': 15, 'ginger': 20
              };
              
              const weatherScore = cropWeatherScores[crop.id] || 75;
              const soilScore = cropSoilScores[crop.id] || 75;
              const riskScore = cropRiskScores[crop.id] || 25;
              
              return (
                <div key={crop.id}>
                  <div
                    onClick={() => setSelectedCrop(crop.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                      selectedCrop === crop.id
                        ? "border-green-500 bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-4xl mb-2">{crop.icon}</div>
                      <h4 className="font-semibold text-gray-800 mb-1">
                        {crop.name}
                      </h4>
                      <div className="text-sm text-gray-600 mb-2">
                        {crop.season} Season
                      </div>
                      
                      {/* Success Rate Badge */}
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mb-3 ${getSuccessColor(successRate)}`}>
                        {successRate}% Success Rate
                      </div>
                      
                      {/* Condition Scores */}
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Weather:</span>
                          <span className={`font-medium ${weatherScore >= 80 ? 'text-green-600' : weatherScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {weatherScore}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Soil:</span>
                          <span className={`font-medium ${soilScore >= 80 ? 'text-green-600' : soilScore >= 60 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {soilScore}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-gray-600">Risk:</span>
                          <span className={`font-medium ${riskScore <= 20 ? 'text-green-600' : riskScore <= 30 ? 'text-yellow-600' : 'text-red-600'}`}>
                            {riskScore}%
                          </span>
                        </div>
                      </div>
                      
                      <div
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mt-2 ${getSuitabilityColor(
                          crop.suitability
                        )}`}
                      >
                        {crop.suitability}% Suitable
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Location Analytics Cards */}
          {selectedCrop && (
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">
                Location Analytics for {location?.name || 'Current Location'}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Weather Conditions */}
                <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex items-center justify-between mb-2">
                    <CloudIcon className="w-6 h-6 text-blue-600" />
                    <span className="text-2xl font-bold text-blue-600">
                      86%
                    </span>
                  </div>
                  <h5 className="font-semibold text-blue-700">Weather Score</h5>
                  <p className="text-sm text-blue-600 mt-1">
                    Optimal rainfall & temperature conditions
                  </p>
                </div>

                {/* Soil Quality */}
                <div className="p-4 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <BeakerIcon className="w-6 h-6 text-green-600" />
                    <span className="text-2xl font-bold text-green-600">
                      82%
                    </span>
                  </div>
                  <h5 className="font-semibold text-green-700">Soil Health</h5>
                  <p className="text-sm text-green-600 mt-1">
                    Nutrient levels & pH balance
                  </p>
                </div>

                {/* Risk Assessment */}
                <div className="p-4 rounded-lg bg-yellow-50 border border-yellow-200">
                  <div className="flex items-center justify-between mb-2">
                    <ShieldCheckIcon className="w-6 h-6 text-yellow-600" />
                    <span className="text-2xl font-bold text-yellow-600">
                      22%
                    </span>
                  </div>
                  <h5 className="font-semibold text-yellow-700">Risk Level</h5>
                  <p className="text-sm text-yellow-600 mt-1">
                    Disease & pest risk factors
                  </p>
                </div>

                {/* Market Potential */}
                <div className="p-4 rounded-lg bg-purple-50 border border-purple-200">
                  <div className="flex items-center justify-between mb-2">
                    <TrophyIcon className="w-6 h-6 text-purple-600" />
                    <span className="text-2xl font-bold text-purple-600">
                      89%
                    </span>
                  </div>
                  <h5 className="font-semibold text-purple-700">Market Potential</h5>
                  <p className="text-sm text-purple-600 mt-1">
                    Demand & price trends
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Disease Prediction */}
      {activeTab === "diseases" && (
        <div className="space-y-6">
          {/* Weather Impact on Disease Risk */}
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-lg p-4 border border-blue-200">
            <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <CloudIcon className="w-5 h-5 mr-2 text-blue-600" />
              Weather Impact Analysis
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  78%
                </div>
                <div className="text-sm text-gray-600">Humidity Level</div>
                <div className="text-xs text-gray-500 mt-1">Affects fungal diseases</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">
                  28.5°C
                </div>
                <div className="text-sm text-gray-600">Avg Temperature</div>
                <div className="text-xs text-gray-500 mt-1">Optimal for crop growth</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-600 mb-1">
                  24%
                </div>
                <div className="text-sm text-gray-600">Disease Risk</div>
                <div className="text-xs text-gray-500 mt-1">Weather-related diseases</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Current Disease Risk
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cropData.diseases.current.map((disease, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border-l-4 ${
                    disease.severity === "High"
                      ? "bg-red-50 border-red-400"
                      : disease.severity === "Medium"
                      ? "bg-yellow-50 border-yellow-400"
                      : "bg-green-50 border-green-400"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-800">
                      {disease.name}
                    </h4>
                    <span
                      className={`text-2xl font-bold ${
                        disease.severity === "High"
                          ? "text-red-600"
                          : disease.severity === "Medium"
                          ? "text-yellow-600"
                          : "text-green-600"
                      }`}
                    >
                      {disease.probability}%
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    <strong>Symptoms:</strong> {disease.symptoms.join(", ")}
                  </div>
                  <div className="text-sm text-gray-600">
                    <strong>Prevention:</strong> {disease.prevention}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              7-Day Disease Risk Forecast
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={cropData.diseases.forecast}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="day"
                  tickFormatter={(value) => `Day ${value}`}
                />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="blightRisk"
                  stroke="#ef4444"
                  name="Blight Risk %"
                />
                <Line
                  type="monotone"
                  dataKey="rotRisk"
                  stroke="#f59e0b"
                  name="Root Rot Risk %"
                />
                <Line
                  type="monotone"
                  dataKey="overallRisk"
                  stroke="#6366f1"
                  name="Overall Risk %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Pest Risk Assessment */}
      {activeTab === "pests" && (
        <div className="space-y-6">
          {/* Environmental Factors Affecting Pests */}
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
            <h4 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
              <BugAntIcon className="w-5 h-5 mr-2 text-yellow-600" />
              Environmental Pest Factors
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-xl font-bold text-green-600 mb-1">
                  18
                </div>
                <div className="text-sm text-gray-600">Beneficial Insects</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-blue-600 mb-1">
                  82%
                </div>
                <div className="text-sm text-gray-600">Moisture Level</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-yellow-600 mb-1">
                  31
                </div>
                <div className="text-sm text-gray-600">Pest Pressure</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-purple-600 mb-1">
                  87%
                </div>
                <div className="text-sm text-gray-600">Natural Control</div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div
              className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-semibold mb-4 ${
                cropData.pestRisk.current === "High"
                  ? "bg-red-100 text-red-800"
                  : cropData.pestRisk.current === "Medium"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-green-100 text-green-800"
              }`}
            >
              Current Risk: {cropData.pestRisk.current}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {cropData.pestRisk.risks.map((pest, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border ${getRiskColor(pest.risk)}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-800">{pest.pest}</h4>
                  <BugAntIcon className="w-5 h-5 text-gray-600" />
                </div>
                <div className="text-2xl font-bold mb-2">{pest.risk}%</div>
                <div className="text-sm text-gray-600 mb-2">
                  <strong>Damage:</strong> {pest.damage}
                </div>
                <div className="text-sm text-gray-600">
                  <strong>Control:</strong> {pest.control}
                </div>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              30-Day Pest Risk Trend
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={cropData.pestRisk.forecast}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="risk"
                  stroke="#ef4444"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Yield Forecasting */}
      {activeTab === "yield" && (
        <div className="space-y-6">
          {/* Success Probability Overview */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border border-green-200">
            <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
              <TrophyIcon className="w-5 h-5 mr-2 text-green-600" />
              Crop Success Probability for {location?.name || 'Current Location'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-green-600 mb-2">
                    84%
                  </div>
                  <div className="text-lg text-gray-700">Overall Success Rate</div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Weather Compatibility:</span>
                  <span className="font-semibold text-green-600">89%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Soil Suitability:</span>
                  <span className="font-semibold text-green-600">86%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Risk Management:</span>
                  <span className="font-semibold text-yellow-600">78%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Market Demand:</span>
                  <span className="font-semibold text-blue-600">92%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-green-600 mb-2">
              {cropData.yieldForecast.predicted} {cropData.yieldForecast.unit}
            </div>
            <div className="text-lg text-gray-600 mb-2">Predicted Yield</div>
            <div className="text-sm text-gray-500">
              {cropData.yieldForecast.confidence}% Confidence Level
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Yield Factors
              </h3>
              <div className="space-y-3">
                {cropData.yieldForecast.factors.map((factor, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-3 h-3 rounded-full mr-3 ${
                          factor.status === "positive"
                            ? "bg-green-500"
                            : "bg-red-500"
                        }`}
                      ></div>
                      <span className="font-medium">{factor.factor}</span>
                    </div>
                    <span className="text-lg font-bold">{factor.impact}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Historical Yield
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={cropData.yieldForecast.historical}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => [
                      `${value.toFixed(1)} tons/ha`,
                      "Yield",
                    ]}
                  />
                  <Bar dataKey="yield" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              Yield Optimization Tips
            </h3>
            <ul className="text-blue-700 text-sm space-y-1">
              <li>
                • Maintain optimal soil moisture levels during critical growth
                stages
              </li>
              <li>
                • Apply balanced fertilization based on soil test
                recommendations
              </li>
              <li>• Monitor for pest and disease pressure regularly</li>
              <li>
                • Consider weather-protected cultivation during extreme
                conditions
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* Growth Recommendations */}
      {activeTab === "recommendations" && (
        <div className="space-y-4">
          {cropData.recommendations.map((rec) => (
            <div
              key={rec.id}
              className={`p-4 rounded-lg border-l-4 ${
                rec.priority === "high"
                  ? "bg-red-50 border-red-400"
                  : rec.priority === "medium"
                  ? "bg-yellow-50 border-yellow-400"
                  : "bg-blue-50 border-blue-400"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium mr-3 ${
                        rec.priority === "high"
                          ? "bg-red-100 text-red-800"
                          : rec.priority === "medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                      }`}
                    >
                      {rec.category}
                    </span>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        rec.priority === "high"
                          ? "bg-red-200 text-red-800"
                          : rec.priority === "medium"
                          ? "bg-yellow-200 text-yellow-800"
                          : "bg-blue-200 text-blue-800"
                      }`}
                    >
                      {rec.priority.toUpperCase()}
                    </span>
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {rec.title}
                  </h4>
                  <p className="text-gray-600 text-sm mb-2">
                    {rec.description}
                  </p>
                  <div className="text-xs text-gray-500">
                    Timeline: {rec.timing}
                  </div>
                </div>
                <LightBulbIcon
                  className={`w-5 h-5 mt-1 ${
                    rec.priority === "high"
                      ? "text-red-500"
                      : rec.priority === "medium"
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

export default CropIntelligence;
