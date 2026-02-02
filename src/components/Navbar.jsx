import { NavLink, Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md px-8 py-4 flex items-center justify-between">

      {/* 🔹 EcoTrail Logo (CLICKABLE) */}
      <Link
        to="/"
        className="text-2xl font-bold text-green-600 hover:opacity-80 transition"
      >
        Eco<span className="text-gray-700">Trail</span>
      </Link>

      {/* 🔹 Right Side Menu */}
      <div className="flex gap-8 text-gray-700 font-medium">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `hover:text-green-600 transition ${
              isActive ? "text-green-600 border-b-2 border-green-600" : ""
            }`
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/electricity"
          className={({ isActive }) =>
            `hover:text-green-600 transition ${
              isActive ? "text-green-600 border-b-2 border-green-600" : ""
            }`
          }
        >
          Electricity
        </NavLink>

        <NavLink
          to="/food"
          className={({ isActive }) =>
            `hover:text-green-600 transition ${
              isActive ? "text-green-600 border-b-2 border-green-600" : ""
            }`
          }
        >
          Food
        </NavLink>

        <NavLink
          to="/vehicle"
          className={({ isActive }) =>
            `hover:text-green-600 transition ${
              isActive ? "text-green-600 border-b-2 border-green-600" : ""
            }`
          }
        >
          Vehicle
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
