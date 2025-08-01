    import React from "react";

const statusColors = {
  "In Progress": "bg-yellow-100 text-yellow-700",
  "Complete": "bg-green-100 text-green-700",
  "Pending": "bg-blue-100 text-blue-700",
};

const StatusBadge = ({ status }) => {
  const colorClass = statusColors[status] || "bg-gray-100 text-gray-700";

  return (
    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${colorClass}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
