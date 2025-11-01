import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Input from "../components/Input";
import Alert from "../components/Alert";
import PasswordStrength from "../components/PasswordStrength";

const RegisterForm = ({ onSwitchToLogin }) => {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return setError("Please fill in all fields");
    register(email, password);
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md border border-gray-100">
      <div className="text-center mb-6">
        <div className="text-3xl font-semibold text-gray-800">Create Account 🚀</div>
        <p className="text-gray-500 text-sm mt-1">Sign up to get started</p>
      </div>

      {error && <Alert message={error} />}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Email Address" type="email" value={email} onChange={setEmail} />
        <Input label="Password" type="password" value={password} onChange={setPassword} />
        <PasswordStrength password={password} />
        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-medium transition duration-200"
        >
          Sign Up
        </button>
      </form>

      <p className="text-center text-sm mt-4 text-gray-500">
        Already have an account?{" "}
        <button onClick={onSwitchToLogin} className="text-green-600 hover:underline">
          Sign in
        </button>
      </p>
    </div>
  );
};

export default RegisterForm;
