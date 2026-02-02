import { Routes, Route } from "react-router-dom";
import Dashboard from "../pages/Dashboard";
import Electricity from "../pages/Electricity";
import Food from "../pages/Food";
import Vehicle from "../pages/Vehicle";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/electricity" element={<Electricity />} />
      <Route path="/food" element={<Food />} />
      <Route path="/vehicle" element={<Vehicle />} />
    </Routes>
  );
};

export default AppRoutes;
