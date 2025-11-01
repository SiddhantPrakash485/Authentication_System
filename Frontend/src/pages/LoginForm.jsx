import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Alert from "../components/Alert";

const LoginForm = ({ onSwitchToRegister }) => {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return setError("Please fill in all fields");
    login(email, password);
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100">
      <div className="text-center mb-6">
        <div className="text-3xl font-semibold text-gray-800">Welcome Back 👋</div>
        <p className="text-gray-500 text-sm mt-1">Sign in to your account</p>
      </div>

      {error && <Alert message={error} />}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email Address" type="email" value={email} onChange={setEmail} />
        <Input label="Password" type="password" value={password} onChange={setPassword} />
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium transition duration-200"
        >
          Sign In
        </button>
      </form>

      <p className="text-center text-sm mt-4 text-gray-500">
        Don’t have an account?{" "}
        <button onClick={onSwitchToRegister} className="text-blue-600 hover:underline">
          Sign up
        </button>
      </p>
    </div>
  );
};

export default LoginForm;
