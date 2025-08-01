import React from "react";
import StatCard from "../components/Cards/StatCard";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const stats = [
  { title: "Customers", value: 3781, percent: "+11.01%", trend: "up" },
  { title: "Orders", value: 1219, percent: "-0.03%", trend: "down" },
  { title: "Revenue", value: "$695", percent: "+15.03%", trend: "up" },
  { title: "Growth", value: "30.1%", percent: "+6.08%", trend: "up" },
];

const barData = [
  { name: "Jan", uv: 18 },
  { name: "Feb", uv: 22 },
  { name: "Mar", uv: 27 },
  { name: "Apr", uv: 23 },
  { name: "May", uv: 30 },
  { name: "Jun", uv: 28 },
];

const lineData = [
  { name: "Jan", current: 12, previous: 18 },
  { name: "Feb", current: 14, previous: 22 },
  { name: "Mar", current: 16, previous: 27 },
  { name: "Apr", current: 18, previous: 23 },
  { name: "May", current: 21, previous: 30 },
  { name: "Jun", current: 25, previous: 28 },
];

const pieData = [
  { name: "Direct", value: 300 },
  { name: "Affiliate", value: 135 },
  { name: "Sponsored", value: 154 },
  { name: "E-mail", value: 48 },
];

const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

const topSellingProducts = [
  { name: "ASOS Ridley High Waist", price: 79.49, quantity: 82, amount: 6518.18 },
  { name: "Marco Lightweight Shirt", price: 128.5, quantity: 37, amount: 4754.5 },
  { name: "Half Sleeve Shirt", price: 39.99, quantity: 64, amount: 2559.36 },
  { name: "Lightweight Jacket", price: 20, quantity: 184, amount: 3680 },
  { name: "Marco Shoes", price: 79.49, quantity: 64, amount: 1965.81 },
];

const Dashboard = () => {
  return (
    

    <div className="grid gap-6 p-4">
        <div>eCommerce</div>
      {/* === Top Section === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stat Cards 2x2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-2">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </div>

        {/* Projections vs Actuals */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h3 className="mb-4 font-medium">Projections vs Actuals</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="uv" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* === Middle Section === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Line Chart */}
        <div className="bg-white p-4 rounded-2xl shadow lg:col-span-2">
          <h3 className="mb-4 font-medium">
            Revenue{" "}
            <span className="text-sm text-gray-400">
              • Current Week $58,211 • Previous Week $68,768
            </span>
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="current" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="previous" stroke="#000" strokeDasharray="5 5" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue by Location */}
        <div className="bg-white p-4 rounded-2xl shadow w-full">
          <div>
            <img src="/images/World Map.png" alt="World Map" className="w-full h-auto" />
          </div>
          <h3 className="mb-4 font-medium">Revenue by Location</h3>
          <div className="text-sm text-gray-700 space-y-2">
            <div className="flex justify-between">
              <span>📍 New York</span> <span>72K</span>
            </div>
            <div className="flex justify-between">
              <span>📍 San Francisco</span> <span>39K</span>
            </div>
            <div className="flex justify-between">
              <span>📍 Sydney</span> <span>25K</span>
            </div>
            <div className="flex justify-between">
              <span>📍 Singapore</span> <span>61K</span>
            </div>
          </div>
        </div>
      </div>

      {/* === Bottom Section === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Selling Products Table */}
        <div className="bg-white p-4 rounded-2xl shadow lg:col-span-2 overflow-x-auto">
          <h3 className="mb-4 font-medium">Top Selling Products</h3>
          <table className="min-w-full text-sm text-left text-gray-700">
            <thead className="text-xs uppercase text-gray-500 border-b">
              <tr>
                <th className="py-2 px-4">Name</th>
                <th className="py-2 px-4">Price</th>
                <th className="py-2 px-4">Quantity</th>
                <th className="py-2 px-4">Amount</th>
              </tr>
            </thead>
            <tbody>
              {topSellingProducts.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  <td className="py-2 px-4">{item.name}</td>
                  <td className="py-2 px-4">${item.price.toFixed(2)}</td>
                  <td className="py-2 px-4">{item.quantity}</td>
                  <td className="py-2 px-4">${item.amount.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Total Sales Pie Chart */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h3 className="mb-4 font-medium">Total Sales</h3>
          <div className="flex flex-col items-center">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <ul className="text-sm mt-2 w-full text-gray-700">
              {pieData.map((item, index) => (
                <li key={index} className="flex justify-between">
                  <span>{item.name}</span>
                  <span>${item.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
