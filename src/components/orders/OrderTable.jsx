import React from "react";
import orders from "../../data/orders";
import OrderRow from "./OrderRow";

const OrderTable = () => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-x-auto">
      <div className="p-4 border-b">
        <h2 className="text-lg font-semibold text-gray-800">Orders</h2>
      </div>
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600 font-medium">
          <tr>
            <th className="px-4 py-3">Order ID</th>
            <th className="px-4 py-3">User</th>
            <th className="px-4 py-3">Project</th>
            <th className="px-4 py-3">Address</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default OrderTable;
