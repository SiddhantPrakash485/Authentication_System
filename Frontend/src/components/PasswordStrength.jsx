import React from "react";

const PasswordStrength = ({ password }) => {
  const getStrength = () => {
    if (password.length === 0) return { label: "", color: "" };
    if (password.length < 6) return { label: "Weak", color: "bg-red-500" };
    if (password.match(/[A-Z]/) && password.match(/[0-9]/))
      return { label: "Strong", color: "bg-green-500" };
    return { label: "Medium", color: "bg-yellow-500" };
  };

  const { label, color } = getStrength();

  return (
    <div className="text-sm text-gray-600 mt-1">
      {label && (
        <div className="flex items-center space-x-2">
          <div className={`h-2 w-20 rounded-full ${color}`}></div>
          <span>{label}</span>
        </div>
      )}
    </div>
  );
};

export default PasswordStrength;
