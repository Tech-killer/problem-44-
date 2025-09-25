import React, { useState, useEffect } from "react";
import { useLanguage } from "../../context/LanguageContext";
import {
  CloudIcon,
  SunIcon,
  CloudArrowDownIcon,
  FireIcon,
  EyeIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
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
} from "recharts";
import { format, addDays } from "date-fns";

const WeatherAnalytics = ({ location }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("current");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock weather data - In real app, this would come from weather API
  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setWeatherData({
        current: {
          temperature: 28,
          humidity: 75,
          windSpeed: 12,
          visibility: 8,
          pressure: 1013,
          condition: "Partly Cloudy",
          icon: "partly-cloudy",
          feelsLike: 32,
          uvIndex: 6,
          rainfall: 0,
        },
        forecast: Array.from({ length: 7 }, (_, i) => ({
          date: addDays(new Date(), i),
          high: 30 + Math.random() * 8,
          low: 22 + Math.random() * 4,
          condition: ["Sunny", "Partly Cloudy", "Cloudy", "Rainy"][
            Math.floor(Math.random() * 4)
          ],
          rainfall: Math.random() * 20,
          humidity: 60 + Math.random() * 30,
        })),
        hourly: Array.from({ length: 24 }, (_, i) => ({
          time: i,
          temperature: 25 + Math.sin(i / 4) * 5 + Math.random() * 3,
          humidity: 65 + Math.random() * 20,
          rainfall: Math.random() * 5,
        })),
        alerts: [
          {
            id: 1,
            type: "warning",
            title: "High Temperature Alert",
            description:
              "Temperature expected to reach 35°C. Ensure adequate irrigation.",
            priority: "medium",
            validUntil: addDays(new Date(), 2),
          },
          {
            id: 2,
            type: "info",
            title: "Favorable Growing Conditions",
            description:
              "Good humidity and temperature for crop growth this week.",
            priority: "low",
            validUntil: addDays(new Date(), 7),
          },
        ],
      });
      setLoading(false);
    }, 1000);
  }, [location]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    );
  }

  const WeatherIcon = ({ condition, className = "w-8 h-8" }) => {
    switch (condition) {
      case "Sunny":
        return <SunIcon className={`${className} text-yellow-500`} />;
      case "Rainy":
        return <CloudArrowDownIcon className={`${className} text-blue-500`} />;
      case "Cloudy":
        return <CloudIcon className={`${className} text-gray-500`} />;
      default:
        return <CloudIcon className={`${className} text-blue-400`} />;
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
          <CloudIcon className="w-7 h-7 text-blue-500 mr-2" />
          {t("weather_analytics")}
        </h2>
        <div className="text-sm text-gray-600">
          {location?.name === "Current Location"
            ? t("current_location")
            : location?.name || t("current_location")}
        </div>
      </div>
      {/* Tab Navigation - fixed syntax */}
      <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
        {[
          { id: "current", label: t("current"), icon: SunIcon },
          { id: "forecast", label: t("7_day_forecast"), icon: ChartBarIcon },
          { id: "hourly", label: t("hourly"), icon: FireIcon },
          { id: "alerts", label: t("alerts"), icon: ExclamationTriangleIcon },
          { id: "insights", label: t("insights"), icon: EyeIcon },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors flex items-center justify-center ${
              activeTab === tab.id
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            <tab.icon className="w-4 h-4 mr-1" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Current Weather */}
      {activeTab === "current" && (
        <div className="space-y-6">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <WeatherIcon
                condition={weatherData.current.condition}
                className="w-16 h-16"
              />
            </div>
            <div className="text-4xl font-bold text-gray-800 mb-2">
              {weatherData.current.temperature}°C
            </div>
            <div className="text-lg text-gray-600 mb-1">
              {t(weatherData.current.condition.toLowerCase().replace(" ", "_"))}
            </div>
            <div className="text-sm text-gray-500">
              {t("feels_like")} {weatherData.current.feelsLike}°C
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <div className="text-blue-600 mb-2">💧</div>
              <div className="text-2xl font-bold text-gray-800">
                {weatherData.current.humidity}%
              </div>
              <div className="text-sm text-gray-600">{t("humidity")}</div>
            </div>
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <ArrowPathIcon className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">
                {weatherData.current.windSpeed} km/h
              </div>
              <div className="text-sm text-gray-600">{t("wind_speed")}</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <EyeIcon className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-800">
                {weatherData.current.visibility} km
              </div>
              <div className="text-sm text-gray-600">{t("visibility")}</div>
            </div>
            <div className="bg-orange-50 rounded-lg p-4 text-center">
              <div className="text-orange-600 mb-2">☀️</div>
              <div className="text-2xl font-bold text-gray-800">
                {weatherData.current.uvIndex}
              </div>
              <div className="text-sm text-gray-600">{t("uv_index")}</div>
            </div>
          </div>
        </div>
      )}

      {/* 7-Day Forecast */}
      {activeTab === "forecast" && (
        <div className="space-y-4">
          {weatherData.forecast.map((day, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <div className="text-sm font-medium text-gray-600 w-16">
                  {index === 0
                    ? t("today")
                    : t(format(day.date, "EEE").toLowerCase())}
                </div>
                <WeatherIcon condition={day.condition} />
                <span className="text-sm text-gray-600">
                  {t(day.condition.toLowerCase().replace(" ", "_"))}
                </span>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-gray-600">
                  💧 {day.rainfall.toFixed(1)}mm
                </div>
                <div className="text-sm text-gray-600">
                  💧 {day.humidity.toFixed(0)}%
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-800">
                    {day.high.toFixed(0)}°
                  </div>
                  <div className="text-sm text-gray-500">
                    {day.low.toFixed(0)}°
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Hourly Data */}
      {activeTab === "hourly" && (
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {t("24_hour_temperature")}
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={weatherData.hourly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  tickFormatter={(value) => `${value}:00`}
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) => `${value}:00`}
                  formatter={(value) => [
                    `${value.toFixed(1)}°C`,
                    "Temperature",
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="temperature"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {t("24_hour_rainfall")}
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weatherData.hourly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis
                  dataKey="time"
                  tickFormatter={(value) => `${value}:00`}
                />
                <YAxis />
                <Tooltip
                  labelFormatter={(value) => `${value}:00`}
                  formatter={(value) => [`${value.toFixed(1)}mm`, "Rainfall"]}
                />
                <Bar dataKey="rainfall" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Alerts */}
      {activeTab === "alerts" && (
        <div className="space-y-4">
          {weatherData.alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-4 rounded-lg border-l-4 ${
                alert.type === "warning"
                  ? "bg-yellow-50 border-yellow-400"
                  : "bg-blue-50 border-blue-400"
              }`}
            >
              <div className="flex items-start">
                <ExclamationTriangleIcon
                  className={`w-5 h-5 mt-0.5 mr-3 ${
                    alert.type === "warning"
                      ? "text-yellow-600"
                      : "text-blue-600"
                  }`}
                />
                <div className="flex-1">
                  <div className="font-semibold text-gray-800">
                    {t(alert.title.toLowerCase().replace(/ /g, "_"))}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {t(alert.description.toLowerCase().replace(/ /g, "_"))}
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    {t("valid_until")}{" "}
                    {format(alert.validUntil, "MMM dd, yyyy")}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Insights */}
      {activeTab === "insights" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-green-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-3">
                {t("irrigation_recommendation")}
              </h3>
              <p className="text-green-700 text-sm mb-4">
                {t("irrigation_recommendation_desc")}
              </p>
              <div className="text-2xl font-bold text-green-600">
                {t("optimal_percent")}
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">
                {t("growth_conditions")}
              </h3>
              <p className="text-blue-700 text-sm mb-4">
                {t("growth_conditions_desc")}
              </p>
              <div className="text-2xl font-bold text-blue-600">
                {t("excellent")}
              </div>
            </div>

            <div className="bg-orange-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-orange-800 mb-3">
                {t("pest_risk")}
              </h3>
              <p className="text-orange-700 text-sm mb-4">
                {t("pest_risk_desc")}
              </p>
              <div className="text-2xl font-bold text-orange-600">
                {t("medium_risk")}
              </div>
            </div>

            <div className="bg-purple-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">
                {t("harvest_window")}
              </h3>
              <p className="text-purple-700 text-sm mb-4">
                {t("harvest_window_desc")}
              </p>
              <div className="text-2xl font-bold text-purple-600">
                {t("harvest_days")}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherAnalytics;
