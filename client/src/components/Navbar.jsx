import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-teal-600 text-white px-6 py-3 flex justify-between items-center shadow-md">
      
      {/* Brand */}
      <h1
        className="text-2xl font-bold cursor-pointer"
        onClick={() => navigate("/dashboard")}
      >
        PrepIQ - AI Interview System
      </h1>

      {/* Links */}
      <div className="flex gap-6 items-center">
        <button
          onClick={() => navigate("/dashboard")}
          className="hover:text-teal-200"
        >
          Dashboard
        </button>

        <button
          onClick={() => navigate("/")}
          className="hover:text-teal-200"
        >
          Home
        </button>

        <button
          onClick={logout}
          className="bg-white text-teal-600 px-3 py-1 rounded hover:bg-gray-100"
        >
          Logout
        </button>
      </div>
    </nav>
  );
}