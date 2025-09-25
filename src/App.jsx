import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LocationProvider } from "./context/LocationContext";
import { LanguageProvider } from "./context/LanguageContext";
import Home from "./components/Home";
import LanguageSelector from "./components/language/language";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <LanguageProvider>
      <LocationProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <main className="flex-1 container mx-auto px-4 py-6">
              <Routes>
                <Route path="/" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </LocationProvider>
    </LanguageProvider>
  );
}

export default App;
