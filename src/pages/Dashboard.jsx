import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const navigate = useNavigate();

  const [electricity, setElectricity] = useState(0);
  const [food, setFood] = useState(0);
  const [vehicle, setVehicle] = useState(0);

  useEffect(() => {
    setElectricity(Number(localStorage.getItem("electricity")) || 0);
    setFood(Number(localStorage.getItem("food")) || 0);
    setVehicle(Number(localStorage.getItem("vehicle")) || 0);
  }, []);

  const total = electricity + food + vehicle;

  const chartData = [
    { name: "Electricity", value: electricity },
    { name: "Food", value: food },
    { name: "Vehicle", value: vehicle },
  ];

  const resetData = () => {
    localStorage.clear();
    setElectricity(0);
    setFood(0);
    setVehicle(0);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-green-50 to-green-100 p-8">
      <h1 className="text-3xl font-bold mb-6">🌍 EcoTrail Dashboard</h1>

      {/* 2️⃣ CLICKABLE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <Card title="⚡ Electricity" value={electricity} onClick={() => navigate("/electricity")} />
        <Card title="🍔 Food" value={food} onClick={() => navigate("/food")} />
        <Card title="🚗 Vehicle" value={vehicle} onClick={() => navigate("/vehicle")} />

        <div className="bg-green-600 text-white rounded-xl p-6 shadow-lg">
          <h3 className="opacity-80">🌱 Total</h3>
          <p className="text-3xl font-bold mt-2">{total} kg CO₂</p>
        </div>
      </div>

      {/* 1️⃣ CHART */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-10">
        <h2 className="text-xl font-bold mb-4">📊 Carbon Emission Chart</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 3️⃣ RESET BUTTON */}
      <button
        onClick={resetData}
        className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition"
      >
        🔄 Reset All Data
      </button>
    </div>
  );
};

const Card = ({ title, value, onClick }) => (
  <div
    onClick={onClick}
    className="bg-white rounded-xl p-6 shadow-lg cursor-pointer hover:scale-105 transition"
  >
    <h3 className="text-gray-500">{title}</h3>
    <p className="text-2xl font-bold mt-2">{value} kg CO₂</p>
    <p className="text-sm text-green-600 mt-1">Click to update</p>
  </div>
);

export default Dashboard;
