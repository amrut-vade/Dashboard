import React from "react";
import OrderTable from "../components/orders/OrderTable";



const OrderList = () => {
      
  return (
    <main className="p-6">
      <div className="text-sm text-gray-500 mb-4">
         <span className="text-black font-medium">OrderList</span>
      </div>
      <OrderTable />
    </main>
  );
};

export default OrderList;
