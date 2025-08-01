import React, { useState } from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {

   const [isUserProfileOpen, setIsUserProfileOpen] = useState(false);

  const toggleUserProfile = () => {
    setIsUserProfileOpen(!isUserProfileOpen);
  };


  return (
    <aside className="w-64 h-screen bg-white shadow-md hidden lg:block overflow-y-auto">
     
      <div className="p-6 text-xl font-bold flex ">  
        <img className="rounded rounded-full w-6 h-6"
            src="https://randomuser.me/api/portraits/women/6.jpg"
            alt="Notifications"
            
       />
       <span className="px-1">ByeWind</span>
       </div>

      {/* Favorites / Recently */}
      <div className="px-4">
        <div className="text-xs text-gray-500 uppercase mb-2 "> <span>Favorites</span> <span className="mx-4">Recently</span>

        </div>
        <ul className="space-y-1 mb-4">
          <li className="text-gray-700 p-2 rounded flex hover:bg-gray-100 cursor-pointer"><img src="/images/Dot.png"></img>Overview</li>
          <li className="text-gray-700 p-2 rounded flex hover:bg-gray-100 cursor-pointer"><img src="/images/Dot.png"></img>Projects</li>
        </ul>
      </div>

  {/* Dashboards */}
<div className="px-4">
  <div className="text-xs flex text-gray-500 uppercase mb-2">Dashboards</div>
  <ul className="space-y-1 mb-4">
    <li  className="flex">
        {/* <img src="/images/iconSet3.png"  
          /> */}
      <Link
         to="/"
         className="flex items-center text-gray-700 p-2 rounded hover:bg-gray-100"
         >
        <img
          src="/images/IconSet3.png"
          alt="icon"
        className="w-5 h-5 mr-2"
        />
    Default
    </Link>
    </li>
    <li className="flex">
         <Link
         to="/order-list"
         className="flex items-center text-gray-700 p-2 rounded hover:bg-gray-100"
         >
        <img
          src="/images/ename.png"
          alt="icon"
        className="w-5 h-5 mr-2"
        />
         eCommerce
    </Link>
    </li>
    <li  className="flex">
        <Link
         to="/order-list"
         className="flex items-center text-gray-700 p-2 rounded hover:bg-gray-100"
         >
        <img
          src="/images/IconSet6.png"
          alt="icon"
        className="w-5 h-5 mr-2"
        />
          Projects
    </Link>
    
    </li>
    <li  className="flex">
      <Link
         to="/order-list"
         className="flex items-center text-gray-700 p-2 rounded hover:bg-gray-100"
         >
        <img
          src="/images/IconSet7.png"
          alt="icon"
        className="w-5 h-5 mr-2"
        />
          Online Courses
      </Link> 
     
    </li>
  </ul>
</div>



      

      <div className="px-4">
        <div className="text-xs text-gray-500 uppercase mb-2">Pages</div>
        <ul className="space-y-1">
          <li
            onClick={toggleUserProfile}
            className="font-semibold flex text-gray-600 text-sm mb-1 cursor-pointer hover:text-black "
          >
            <span>{isUserProfileOpen ?  "🔽" :"▶️"}</span>
              <img
             src="/images/IconSet8.png"
             alt="icon"
             className="w-5 h-5 mr-2"
             />
             
            User Profile
           
          </li>

          {isUserProfileOpen && (
            <>
              <li className="text-gray-700 p-2 rounded hover:bg-gray-100 cursor-pointer">Overview</li>
              <li className="text-gray-700 p-2 rounded hover:bg-gray-100 cursor-pointer">Projects</li>
              <li className="text-gray-700 p-2 rounded hover:bg-gray-100 cursor-pointer">Campaigns</li>
              <li className="text-gray-700 p-2 rounded hover:bg-gray-100 cursor-pointer">Documents</li>
              <li className="text-gray-700 p-2 rounded hover:bg-gray-100 cursor-pointer">Followers</li>
            </>
          )}

          {/* Remaining page items */}
          <li className="text-gray-700 p-2 flex rounded hover:bg-gray-100 cursor-pointer"> 
            <img
             src="/images/IconSet9.png"
             alt="icon"
             className="w-5 h-5 mr-2"
           />
        Account</li>
          <li className="text-gray-700 p-2 flex rounded hover:bg-gray-100 cursor-pointer">
              <img
             src="/images/IconSet 10.png"
             alt="icon"
             className="w-5 h-5 mr-2"
           />
            Corporate</li>
          <li className="text-gray-700 p-2 flex rounded hover:bg-gray-100 cursor-pointer">
               <img
             src="/images/IconSetb.png"
             alt="icon"
             className="w-5 h-5 mr-2"
           />
            Blog</li>
          <li className="text-gray-700 p-2 flex rounded hover:bg-gray-100 cursor-pointer">
              <img
             src="/images/IconSet11.png"
             alt="icon"
             className="w-5 h-5 mr-2"
            />
            Social</li>
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;



