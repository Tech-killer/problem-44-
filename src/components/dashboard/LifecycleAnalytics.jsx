import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import {
  ChartBarIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  CalendarIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";
import { format, addDays, differenceInDays } from "date-fns";

const LifecycleAnalytics = ({ location, selectedCrop = "rice" }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("timeline");
  const [lifecycleData, setLifecycleData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock lifecycle data - In real app, this would come from agricultural APIs
  useEffect(() => {
    setTimeout(() => {
      const startDate = new Date();
      setLifecycleData({
        timeline: {
          totalDuration: 120, // days
          currentDay: 45,
          stages: [
            {
              name: "Seed Preparation",
              duration: 5,
              startDay: 0,
              endDay: 5,
              status: "completed",
              description: "Seed selection and treatment",
            },
            {
              name: "Germination",
              duration: 10,
              startDay: 5,
              endDay: 15,
              status: "completed",
              description: "Seed sprouting and initial growth",
            },
            {
              name: "Vegetative Growth",
              duration: 40,
              startDay: 15,
              endDay: 55,
              status: "current",
              description: "Active leaf and stem development",
            },
            {
              name: "Reproductive Phase",
              duration: 35,
              startDay: 55,
              endDay: 90,
              status: "pending",
              description: "Flowering and grain formation",
            },
            {
              name: "Maturation",
              duration: 30,
              startDay: 90,
              endDay: 120,
              status: "pending",
              description: "Grain filling and ripening",
            },
          ],
        },
        progress: {
          overall: 37.5,
          stages: [
            { stage: "Germination", progress: 100, health: 95 },
            { stage: "Vegetative", progress: 75, health: 88 },
            { stage: "Reproductive", progress: 0, health: null },
            { stage: "Maturation", progress: 0, health: null },
          ],
          growthCurve: Array.from({ length: 120 }, (_, i) => ({
            day: i + 1,
            height: Math.min(
              100,
              Math.pow(i / 120, 0.7) * 100 + Math.random() * 5
            ),
            biomass: Math.min(
              100,
              Math.pow(i / 120, 0.8) * 100 + Math.random() * 8
            ),
          })),
        },
        requirements: {
          current: [
            {
              type: "Water",
              amount: 25,
              unit: "mm/week",
              status: "adequate",
              trend: "stable",
            },
            {
              type: "Nitrogen",
              amount: 40,
              unit: "kg/ha",
              status: "low",
              trend: "decreasing",
            },
            {
              type: "Phosphorus",
              amount: 15,
              unit: "kg/ha",
              status: "adequate",
              trend: "stable",
            },
            {
              type: "Potassium",
              amount: 30,
              unit: "kg/ha",
              status: "high",
              trend: "increasing",
            },
            {
              type: "Temperature",
              amount: 28,
              unit: "°C avg",
              status: "optimal",
              trend: "stable",
            },
            {
              type: "Sunlight",
              amount: 8,
              unit: "hours/day",
              status: "adequate",
              trend: "stable",
            },
          ],
          upcoming: [
            {
              stage: "Reproductive Phase",
              daysUntil: 10,
              requirements: [
                "Increase water to 35mm/week",
                "Apply phosphorus fertilizer (20kg/ha)",
                "Monitor for flowering pests",
                "Maintain temperature 25-30°C",
              ],
            },
            {
              stage: "Maturation",
              daysUntil: 45,
              requirements: [
                "Reduce watering gradually",
                "Apply potassium boost (15kg/ha)",
                "Prepare for harvest equipment",
                "Monitor grain moisture content",
              ],
            },
          ],
        },
        riskAssessment: {
          currentRisks: [
            {
              type: "Weather",
              risk: "Medium",
              factor: "Heavy rainfall expected",
              impact: "Potential waterlogging",
              mitigation: "Ensure proper drainage",
            },
            {
              type: "Nutrient",
              risk: "High",
              factor: "Low nitrogen levels",
              impact: "Reduced growth rate",
              mitigation: "Apply nitrogen fertilizer immediately",
            },
            {
              type: "Pest",
              risk: "Low",
              factor: "Favorable conditions for aphids",
              impact: "Minor leaf damage",
              mitigation: "Weekly monitoring",
            },
          ],
          riskTrend: Array.from({ length: 30 }, (_, i) => ({
            day: i + 1,
            weather: 20 + Math.sin(i / 7) * 15 + Math.random() * 10,
            disease: 15 + Math.random() * 20,
            pest: 25 + Math.sin(i / 5) * 10 + Math.random() * 8,
            nutrient: 30 + Math.cos(i / 10) * 15 + Math.random() * 5,
          })),
        },
        harvestPrediction: {
          expectedDate: addDays(startDate, 120),
          confidence: 85,
          yieldEstimate: 4.2,
          qualityScore: 88,
          factors: [
            { factor: "Weather Alignment", score: 85, weight: 30 },
            { factor: "Soil Nutrition", score: 78, weight: 25 },
            { factor: "Pest Management", score: 92, weight: 20 },
            { factor: "Growth Progress", score: 88, weight: 25 },
          ],
          marketConditions: {
            currentPrice: 2800,
            forecastPrice: 3200,
            priceConfidence: 72,
            demandTrend: "increasing",
          },
        },
      });
      setLoading(false);
    }, 1000);
  }, [location, selectedCrop]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
      </div>
    );
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "completed":
        return "text-green-600 bg-green-50";
      case "current":
        return "text-blue-600 bg-blue-50";
      case "pending":
        return "text-gray-600 bg-gray-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getRequirementStatus = (status) => {
    switch (status) {
      case "optimal":
        return "text-green-600 bg-green-50";
      case "adequate":
        return "text-blue-600 bg-blue-50";
      case "low":
        return "text-red-600 bg-red-50";
      case "high":
        return "text-orange-600 bg-orange-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case "high":
        return "text-red-600 bg-red-50 border-red-200";
      case "medium":
        return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "low":
        return "text-green-600 bg-green-50 border-green-200";
      default:
        return "text-gray-600 bg-gray-50 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <ChartBarIcon className="w-7 h-7 text-purple-500 mr-2" />
          {t("lifecycle_analytics")}
        </h2>
        <div className="text-sm text-gray-600">
          {(location?.name === "Current Location"
            ? t("current_location")
            : location?.name || t("current_location")) + " • "}
          {selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        {[
          { id: "timeline", label: t("growth_timeline"), icon: ClockIcon },
          { id: "progress", label: t("stage_progress"), icon: CheckCircleIcon },
          { id: "requirements", label: t("requirements"), icon: ChartBarIcon },
          {
            id: "risks",
            label: t("risk_assessment"),
            icon: ExclamationTriangleIcon,
          },
          { id: "harvest", label: t("harvest_prediction"), icon: TrophyIcon },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors flex items-center justify-center ${
              activeTab === tab.id
                ? "bg-white text-purple-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <tab.icon className="w-4 h-4 mr-1" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Growth Timeline */}
      {activeTab === "timeline" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between bg-purple-50 rounded-lg p-4">
            <div>
              <div className="text-2xl font-bold text-purple-600">
                Day {lifecycleData.timeline.currentDay} of{" "}
                {lifecycleData.timeline.totalDuration}
              </div>
              <div className="text-purple-700">
                {(
                  (lifecycleData.timeline.currentDay /
                    lifecycleData.timeline.totalDuration) *
                  100
                ).toFixed(1)}
                % Complete
              </div>
            </div>
            <div className="text-4xl">🌾</div>
          </div>

          <div className="space-y-4">
            {lifecycleData.timeline.stages.map((stage, index) => (
              <div
                key={index}
                className={`p-4 rounded-lg border-l-4 ${
                  stage.status === "completed"
                    ? "border-green-500 bg-green-50"
                    : stage.status === "current"
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-300 bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-800">{stage.name}</h4>
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                        stage.status
                      )}`}
                    >
                      {stage.status}
                    </span>
                    <span className="text-sm text-gray-600">
                      {stage.duration} days
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-2">
                  {stage.description}
                </p>
                <div className="text-xs text-gray-500">
                  Days {stage.startDay}-{stage.endDay}
                </div>
                {stage.status === "current" && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span>Progress in this stage</span>
                      <span>
                        {(
                          ((lifecycleData.timeline.currentDay -
                            stage.startDay) /
                            stage.duration) *
                          100
                        ).toFixed(0)}
                        %
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${
                            ((lifecycleData.timeline.currentDay -
                              stage.startDay) /
                              stage.duration) *
                            100
                          }%`,
                        }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stage Progress */}
      {activeTab === "progress" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Stage Completion
              </h3>
              <div className="space-y-3">
                {lifecycleData.progress.stages.map((stage, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center">
                      <div
                        className={`w-3 h-3 rounded-full mr-3 ${
                          stage.progress === 100
                            ? "bg-green-500"
                            : stage.progress > 0
                            ? "bg-blue-500"
                            : "bg-gray-300"
                        }`}
                      ></div>
                      <span className="font-medium">{stage.stage}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold">{stage.progress}%</div>
                      {stage.health && (
                        <div className="text-xs text-gray-600">
                          Health: {stage.health}%
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Overall Progress
              </h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-purple-600 mb-2">
                  {lifecycleData.progress.overall}%
                </div>
                <div className="text-gray-600">Complete</div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 mb-4">
                <div
                  className="bg-purple-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${lifecycleData.progress.overall}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Growth Curve
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart
                data={lifecycleData.progress.growthCurve.slice(
                  0,
                  lifecycleData.timeline.currentDay
                )}
              >
                <defs>
                  <linearGradient
                    id="heightGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1} />
                  </linearGradient>
                  <linearGradient
                    id="biomassGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="height"
                  stroke="#8b5cf6"
                  fillOpacity={1}
                  fill="url(#heightGradient)"
                  name="Height %"
                />
                <Area
                  type="monotone"
                  dataKey="biomass"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#biomassGradient)"
                  name="Biomass %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Requirements Tracking */}
      {activeTab === "requirements" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Current Requirements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {lifecycleData.requirements.current.map((req, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${getRequirementStatus(
                    req.status
                  )}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold">{req.type}</h4>
                    <span
                      className={`text-xs px-2 py-1 rounded ${
                        req.trend === "increasing"
                          ? "bg-green-100 text-green-800"
                          : req.trend === "decreasing"
                          ? "bg-red-100 text-red-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {req.trend}
                    </span>
                  </div>
                  <div className="text-2xl font-bold mb-1">
                    {req.amount} {req.unit}
                  </div>
                  <div className="text-xs capitalize font-medium">
                    {req.status}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Upcoming Stage Requirements
            </h3>
            <div className="space-y-4">
              {lifecycleData.requirements.upcoming.map((stage, index) => (
                <div
                  key={index}
                  className="p-4 bg-blue-50 rounded-lg border border-blue-200"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold text-blue-800">
                      {stage.stage}
                    </h4>
                    <span className="text-sm text-blue-600">
                      In {stage.daysUntil} days
                    </span>
                  </div>
                  <ul className="space-y-1 text-sm text-blue-700">
                    {stage.requirements.map((req, reqIndex) => (
                      <li key={reqIndex} className="flex items-center">
                        <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Risk Assessment */}
      {activeTab === "risks" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Current Risk Factors
            </h3>
            <div className="space-y-3">
              {lifecycleData.riskAssessment.currentRisks.map((risk, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${getRiskColor(risk.risk)}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <span className="font-semibold text-gray-800 mr-3">
                          {risk.type}
                        </span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            risk.risk === "High"
                              ? "bg-red-100 text-red-800"
                              : risk.risk === "Medium"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {risk.risk} Risk
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        <strong>Factor:</strong> {risk.factor}
                      </div>
                      <div className="text-sm text-gray-600 mb-2">
                        <strong>Impact:</strong> {risk.impact}
                      </div>
                      <div className="text-sm text-gray-600">
                        <strong>Mitigation:</strong> {risk.mitigation}
                      </div>
                    </div>
                    <ExclamationTriangleIcon
                      className={`w-5 h-5 mt-1 ${
                        risk.risk === "High"
                          ? "text-red-500"
                          : risk.risk === "Medium"
                          ? "text-yellow-500"
                          : "text-green-500"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              30-Day Risk Trend
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={lifecycleData.riskAssessment.riskTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="weather"
                  stroke="#3b82f6"
                  name="Weather Risk %"
                />
                <Line
                  type="monotone"
                  dataKey="disease"
                  stroke="#ef4444"
                  name="Disease Risk %"
                />
                <Line
                  type="monotone"
                  dataKey="pest"
                  stroke="#f59e0b"
                  name="Pest Risk %"
                />
                <Line
                  type="monotone"
                  dataKey="nutrient"
                  stroke="#8b5cf6"
                  name="Nutrient Risk %"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Harvest Prediction */}
      {activeTab === "harvest" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Harvest Prediction
              </h3>
              <div className="bg-green-50 rounded-lg p-6">
                <CalendarIcon className="w-12 h-12 text-green-600 mx-auto mb-3" />
                <div className="text-lg font-semibold text-green-800 mb-2">
                  {format(
                    lifecycleData.harvestPrediction.expectedDate,
                    "MMM dd, yyyy"
                  )}
                </div>
                <div className="text-sm text-green-600 mb-4">
                  {differenceInDays(
                    lifecycleData.harvestPrediction.expectedDate,
                    new Date()
                  )}{" "}
                  days remaining
                </div>
                <div className="text-xs text-green-700">
                  {lifecycleData.harvestPrediction.confidence}% Confidence
                </div>
              </div>
            </div>

            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Yield & Quality
              </h3>
              <div className="bg-amber-50 rounded-lg p-6">
                <TrophyIcon className="w-12 h-12 text-amber-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-amber-800 mb-2">
                  {lifecycleData.harvestPrediction.yieldEstimate} tons/ha
                </div>
                <div className="text-lg font-semibold text-amber-600 mb-2">
                  Quality Score: {lifecycleData.harvestPrediction.qualityScore}%
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Prediction Factors
            </h3>
            <div className="space-y-3">
              {lifecycleData.harvestPrediction.factors.map((factor, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center">
                    <span className="font-medium mr-3">{factor.factor}</span>
                    <span className="text-sm text-gray-600">
                      ({factor.weight}% weight)
                    </span>
                  </div>
                  <div className="text-lg font-bold">{factor.score}%</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-800 mb-3">
              Market Conditions
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  ₹
                  {
                    lifecycleData.harvestPrediction.marketConditions
                      .currentPrice
                  }
                </div>
                <div className="text-sm text-blue-700">
                  Current Price/quintal
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  ₹
                  {
                    lifecycleData.harvestPrediction.marketConditions
                      .forecastPrice
                  }
                </div>
                <div className="text-sm text-green-700">
                  Forecast Price/quintal
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-600">
                  {
                    lifecycleData.harvestPrediction.marketConditions
                      .priceConfidence
                  }
                  %
                </div>
                <div className="text-sm text-gray-700">Price Confidence</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 capitalize">
                  {lifecycleData.harvestPrediction.marketConditions.demandTrend}
                </div>
                <div className="text-sm text-purple-700">Demand Trend</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LifecycleAnalytics;
