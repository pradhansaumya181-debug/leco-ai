import { useState } from "react";
import { electricityCarbon } from "../utils/calculations";
import { Page, Input } from "../components/PageLayout";

const Electricity = () => {
  const [units, setUnits] = useState("");

  const calculate = () => {
    const value = electricityCarbon(Number(units));
    localStorage.setItem("electricity", value);
    alert("Electricity data saved!");
  };

  return (
    <Page
      title="⚡ Electricity Consumption"
      desc="Calculate emissions from electricity usage"
      future={[
        "📅 Monthly usage tracking",
        "📉 Bill reduction tips",
        "⚡ Renewable energy insights",
      ]}
    >
      <Input
        placeholder="Enter units (kWh)"
        value={units}
        onChange={(e) => setUnits(e.target.value)}
        onClick={calculate}
      />
    </Page>
  );
};

export default Electricity;
