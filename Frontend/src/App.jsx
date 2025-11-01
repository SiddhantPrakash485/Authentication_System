import React, { useState } from "react";
import { useAuth } from "./context/AuthContext";
import LoginForm from "./pages/LoginForm";
import RegisterForm from "./pages/RegisterForm";
import Dashboard from "./pages/Dashboard";

const App = () => {
  const [view, setView] = useState("login");
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (user) return <Dashboard />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      {view === "login" ? (
        <LoginForm onSwitchToRegister={() => setView("register")} />
      ) : (
        <RegisterForm onSwitchToLogin={() => setView("login")} />
      )}
    </div>
  );
};

export default App;
