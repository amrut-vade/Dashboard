import React from "react";
import StatusBadge from "./StatusBadge";

const OrderRow = ({ order }) => {
  return (
    <tr className="border-b hover:bg-gray-50">
      <td className="px-4 py-3 whitespace-nowrap font-medium text-sm">{order.id}</td>
      <td className="px-4 py-3 flex items-center gap-3">
        <img src={order.avatar} alt={order.user} className="w-8 h-8 rounded-full" />
        <span className="text-sm font-medium">{order.user}</span>
      </td>
      <td className="px-4 py-3 text-sm">{order.project}</td>
      <td className="px-4 py-3 text-sm">{order.address}</td>
      <td className="px-4 py-3 text-sm">{order.date}</td>
      <td className="px-4 py-3">
        <StatusBadge status={order.status} />
      </td>
    </tr>
  );
};

export default OrderRow;
