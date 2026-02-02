import { useState } from "react";
import { foodCarbon } from "../utils/calculations";
import { Page, Input } from "../components/PageLayout";


const Food = () => {
  const [meals, setMeals] = useState("");

  const calculate = () => {
    const value = foodCarbon(Number(meals));
    localStorage.setItem("food", value);
    alert("Food data saved!");
  };

  return (
    <Page
      title="🍔 Food Consumption"
      desc="Estimate carbon impact of your meals"
      future={[
        "🥗 Diet comparison",
        "🌱 Veg vs non-veg impact",
        "📊 Nutrition analytics",
      ]}
    >
      <Input
        placeholder="Meals per day"
        value={meals}
        onChange={(e) => setMeals(e.target.value)}
        onClick={calculate}
      />
    </Page>
  );
};

export default Food;
