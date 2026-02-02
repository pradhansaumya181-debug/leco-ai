import { useState } from "react";
import { vehicleCarbon } from "../utils/calculations";
import { Page, Input } from "../components/PageLayout";


const Vehicle = () => {
  const [km, setKm] = useState("");

  const calculate = () => {
    const value = vehicleCarbon(Number(km));
    localStorage.setItem("vehicle", value);
    alert("Vehicle data saved!");
  };

  return (
    <Page
      title="🚗 Vehicle Travel"
      desc="Calculate travel-related emissions"
      future={[
        "🗺 Route optimization",
        "⚡ EV comparison",
        "📈 Travel analytics",
      ]}
    >
      <Input
        placeholder="Kilometers travelled"
        value={km}
        onChange={(e) => setKm(e.target.value)}
        onClick={calculate}
      />
    </Page>
  );
};

export default Vehicle;
