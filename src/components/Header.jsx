import {
  HomeIcon,
  MapPinIcon,
  Cog6ToothIcon,
} from "@heroicons/react/24/outline";
import { useLocation } from "../context/LocationContext";
import { useLanguage } from "../context/LanguageContext";
import LanguageSelector from "./language/language";

const Header = () => {
  const { location, resetLocation } = useLocation();
  const { t } = useLanguage();
  return (
    <header className="bg-gradient-to-r from-blue-700 via-green-500 to-teal-400 shadow-lg py-4 px-8 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <HomeIcon className="h-8 w-8 text-green-200 mr-2" />
        <span className="text-white text-2xl font-bold tracking-wide">
          {t("agricultural_analytics_dashboard")}
        </span>
      </div>
      <div className="flex items-center space-x-8">
        <div className="flex items-center text-white text-base">
          <MapPinIcon className="w-5 h-5 mr-1" />
          <span>
            {location?.name === "Current Location"
              ? t("current_location")
              : location?.name || t("current_location")}
          </span>
          {location?.district && (
            <span className="text-gray-200 ml-1">• {location.district}</span>
          )}
        </div>
        <button
          onClick={resetLocation}
          className="flex items-center px-3 py-2 text-white hover:text-yellow-300 hover:bg-green-600 rounded-lg transition-colors mr-4"
        >
          <Cog6ToothIcon className="w-5 h-5 mr-1" />
          {t("change_location")}
        </button>
        <LanguageSelector />
      </div>
    </header>
  );
};

export default Header;
