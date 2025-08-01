import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import { Info } from "./components/Layout/Info";
import Dashboard from "./pages/Dashboard";
import OrderList from "./pages/OrderList";

const App = () => {
  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="flex-1 p-4 bg-gray-100">
            <Routes>  
              <Route path="/" element={<Dashboard/>} />
               <Route path="/order-list" element={<OrderList/>} />
            </Routes>
          </main>
        </div>
           <Info/>
      </div>
    </Router>
  );
};

export default App;