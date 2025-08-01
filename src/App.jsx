// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Layout/Sidebar";
// import Header from "./components/Layout/Header";
// import { Info } from "./components/Layout/Info";
// import Dashboard from "./pages/Dashboard";
// import OrderList from "./pages/OrderList";

// const App = () => {
//   return (
//     <Router>
//       <div className="flex min-h-screen">
//         <Sidebar />
//         <div className="flex-1 flex flex-col">
//           <Header />
//           <main className="flex-1 p-4 bg-gray-100">
//             <Routes>  
//               <Route path="/" element={<Dashboard/>} />
//                <Route path="/order-list" element={<OrderList/>} />
//             </Routes>
//           </main>
//         </div>
//            <Info/>
//       </div>
//     </Router>
//   );
// };

// export default App;

import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Layout/Sidebar";
import Header from "./components/Layout/Header";
import { Info } from "./components/Layout/Info";
import Dashboard from "./pages/Dashboard";
import OrderList from "./pages/OrderList";

const App = () => {
  const [theme, setTheme] = useState("light");

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Update HTML class and localStorage when theme changes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === "light" ? "dark" : "light"));
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header toggleTheme={toggleTheme} theme={theme} />
          <main className="flex-1 p-4">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/order-list" element={<OrderList />} />
            </Routes>
          </main>
        </div>
        <Info />
      </div>
    </Router>
  );
};

export default App;
