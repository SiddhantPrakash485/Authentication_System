import React from "react";

const Alert = ({ message }) => {
  return (
    <div className="bg-red-50 border border-red-400 text-red-700 px-3 py-2 rounded-lg mb-3 text-sm">
      {message}
    </div>
  );
};

export default Alert;
