import React from "react";
import { useLocation } from "../context/LocationContext";
import { useLanguage } from "../context/LanguageContext";
import LocationInput from "./location/LocationInput";
import Dashboard from "./dashboard/Dashboard";

const Home = () => {
  const { isLocationSet } = useLocation();
  const { t } = useLanguage();

  if (!isLocationSet) {
    return <LocationInput />;
  }

  // Example: If you want to show a heading, use t('dashboard_title')
  return <Dashboard />;
};

export default Home;
