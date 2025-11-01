import React from "react";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 text-center border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Welcome, {user.email}</h1>
        <p className="text-gray-600 mb-4">You’re now logged in 🎉</p>
        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg transition duration-200"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
