import React from "react";

const StatCard = ({ title, value, trend, percent }) => {
  return (
    <div className="bg-white rounded-2xl shadow p-4 hover:shadow-md transition">
      <h4 className="text-gray-500 text-sm font-medium">{title}</h4>
      <div className="text-2xl font-bold">{value}</div>
      <div className={`text-sm mt-1 font-medium ${trend === "up" ? "text-green-500" : "text-red-500"}`}>
        {trend === "up" ? "🔼" : "🔽"} {percent}
      </div>
    </div>
  );
};

export default StatCard;
