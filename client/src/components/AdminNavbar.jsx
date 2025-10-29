// src/components/AdminNavbar.jsx
import { useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="bg-blue-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Title */}
          <div
            className="text-xl font-bold cursor-pointer flex items-center"
            onClick={() => navigate("/admin")}
            onKeyDown={(e) => e.key === "Enter" && navigate("/admin")}
            tabIndex={0}
            aria-label="Go to Admin Dashboard"
          >
            Admin Panel
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="bg-white text-blue-700 font-medium px-4 py-2 rounded-lg shadow-sm hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700 transition"
            aria-label="Log out"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;