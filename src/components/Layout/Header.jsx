import React from "react";

const Header = () => {
  return (
    <header className="w-full px-4 py-2 shadow bg-white flex justify-between items-center">
      {/* Left Side: Breadcrumb with icons */}
      <div className="flex items-center space-x-2 text-gray-700 text-sm">
        {/* <input type="checkbox" className="form-checkbox h-4 w-4" /> */}
          <img
            src="/images/Button1.png"
            alt="Notifications"
            className="w-6 h-6"
           />
        {/* <span className="text-yellow-500">★</span> */}
         <img
            src="/images/Button5.png"
            alt="Notifications"
            className="w-6 h-6"
           />
        <span className="text-gray-600">Dashboards</span>
        <span>/</span>
        <span className="font-medium text-black">Default</span>
      </div>

      {/* Right Side: Search & icons */}
      <div className="flex items-center space-x-4">
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-1 rounded-md text-sm w-48 focus:outline-none"
        />
        <span className="text-xl cursor-pointer">
           <img
            src="/images/Button3.png"
            alt="Notifications"
            className="w-6 h-6"
           /></span>
        <span className="text-xl cursor-pointer">
           <img
            src="/images/Button2.png"
            alt="Notifications"
            className="w-6 h-6"
           /></span>
        <span className="text-xl cursor-pointer">          
          <img
            src="/images/Button.png"
            alt="Notifications"
            className="w-6 h-6"
           />
          </span>
        <span className="text-xl cursor-pointer">
           <img
            src="/images/Button1.png"
            alt="Notifications"
            className="w-6 h-6"
           /> </span>
      </div>
    </header>
  );
};

export default Header;
