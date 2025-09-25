import React, { createContext, useContext, useState } from 'react';

const LocationContext = createContext();

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
};

export const LocationProvider = ({ children }) => {
  const [location, setLocation] = useState(null);
  const [isLocationSet, setIsLocationSet] = useState(false);

  const updateLocation = (locationData) => {
    setLocation(locationData);
    setIsLocationSet(true);
  };

  const resetLocation = () => {
    setLocation(null);
    setIsLocationSet(false);
  };

  return (
    <LocationContext.Provider value={{
      location,
      isLocationSet,
      updateLocation,
      resetLocation
    }}>
      {children}
    </LocationContext.Provider>
  );
};