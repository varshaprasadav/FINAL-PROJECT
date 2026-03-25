import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar1 = () => {
  const navigate = useNavigate();
  const { profile, logout } = useAuth(); 

  const handleLogout = async () => {
    await logout();      
    navigate("/login");
  };

  return (
    <div className="bg-blue-600 h-14 flex justify-between items-center px-6">

    
      <div>
        <h1 className="text-white text-xl font-bold">
          Welcome, {profile?.userName || "User"}
        </h1>
        <p className="text-white text-sm">{profile?.email || ""}</p>
      </div>

    
      <div className="flex items-center space-x-4">
        <Link to="/dashboard">
          <button className="bg-violet-600 text-white font-semibold h-8 w-28 rounded hover:bg-violet-700">
            Dashboard
          </button>
        </Link>

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white font-semibold h-8 w-24 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

    </div>
  );
};

export default Navbar1;