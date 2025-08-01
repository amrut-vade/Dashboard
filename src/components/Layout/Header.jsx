import React from "react";
import { Sun, Moon } from "lucide-react"; 
import { useState , useEffect} from "react";

const Header = () => {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    // <header className="w-full px-4 py-2 shadow bg-white flex justify-between items-center">
    //   {/* Left Side: Breadcrumb with icons */}
    //   <div className="flex items-center space-x-2 text-gray-700 text-sm">
    //     {/* <input type="checkbox" className="form-checkbox h-4 w-4" /> */}
    //       <img
    //         src="/images/Button1.png"
    //         alt="Notifications"
    //         className="w-6 h-6"
    //        />
    //     {/* <span className="text-yellow-500">★</span> */}
    //      <img
    //         src="/images/Button5.png"
    //         alt="Notifications"
    //         className="w-6 h-6"
    //        />
    //     <span className="text-gray-600">Dashboards</span>
    //     <span>/</span>
    //     <span className="font-medium text-black">Default</span>
    //   </div>

    //   {/* Right Side: Search & icons */}
    //   <div className="flex items-center space-x-4">
    //     <input
    //       type="text"
    //       placeholder="Search..."
    //       className="border px-3 py-1 rounded-md text-sm w-48 focus:outline-none"
    //     />
    //     <span className="text-xl cursor-pointer">
    //        <img
    //         src="/images/Button3.png"
    //         alt="Notifications"
    //         className="w-6 h-6"
    //        /></span>
    //     <span className="text-xl cursor-pointer">
    //        <img
    //         src="/images/Button2.png"
    //         alt="Notifications"
    //         className="w-6 h-6"
    //        /></span>
    //     <span className="text-xl cursor-pointer">          
    //       <img
    //         src="/images/Button.png"
    //         alt="Notifications"
    //         className="w-6 h-6"
    //        />
    //       </span>
    //     <span className="text-xl cursor-pointer">
    //        <img
    //         src="/images/Button1.png"
    //         alt="Notifications"
    //         className="w-6 h-6"
    //        /> </span>
    //   </div>
    // </header>


      <header className="w-full px-4 py-2 shadow bg-white dark:bg-gray-800 flex justify-between items-center">
      {/* Left Side: Breadcrumb with icons */}
      <div className="flex items-center space-x-2 text-gray-700 dark:text-gray-200 text-sm">
        <img src="/images/Button1.png" alt="Icon1" className="w-6 h-6" />
        <img src="/images/Button5.png" alt="Icon2" className="w-6 h-6" />
        <span>Dashboards</span>
        <span>/</span>
        <span className="font-medium text-black dark:text-white">Default</span>
      </div>

      {/* Right Side: Search & icons */}
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-1 rounded-md text-sm w-48 focus:outline-none dark:bg-gray-700 dark:text-white dark:border-gray-600"
        />

        {/* Your existing image icons */}
        <img src="/images/Button3.png" alt="Btn3" className="w-6 h-6 cursor-pointer" />
        <img src="/images/Button2.png" alt="Btn2" className="w-6 h-6 cursor-pointer" />
        <img src="/images/Button.png" alt="Btn" className="w-6 h-6 cursor-pointer" />
        <img src="/images/Button1.png" alt="Btn1" className="w-6 h-6 cursor-pointer" />

        {/* Dark Mode Toggle Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="ml-2 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-400" />
          ) : (
            <Moon className="w-5 h-5 text-gray-800" />
          )}
        </button>
      </div>
    </header>    
  );
};

export default Header;
