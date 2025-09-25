import React, { useState } from "react";
import { useLanguage, languages } from "../../context/LanguageContext";

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="px-4 py-2 rounded-full bg-gray-100 border border-gray-300 text-black font-medium ml-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      >
        {languages[language]}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
          {Object.entries(languages).map(([key, label]) => (
            <div
              key={key}
              onClick={() => {
                setLanguage(key);
                setOpen(false);
              }}
              className={`px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                language === key ? "bg-gray-100" : "bg-white"
              }`}
            >
              {label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
