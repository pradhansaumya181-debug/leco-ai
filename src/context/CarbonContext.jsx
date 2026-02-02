import { createContext, useState } from "react";

export const CarbonContext = createContext();

export function CarbonProvider({ children }) {
  const [electricity, setElectricity] = useState(0);
  const [food, setFood] = useState(0);
  const [vehicle, setVehicle] = useState(0);

  return (
    <CarbonContext.Provider
      value={{
        electricity,
        food,
        vehicle,
        total: electricity + food + vehicle,
        setElectricity,
        setFood,
        setVehicle,
      }}
    >
      {children}
    </CarbonContext.Provider>
  );
}

