import React from "react";

const notifications = [
  { icon: "🛎️", text: "You have a bug that needs...", time: "Just now" },
  { icon: "👤", text: "New user registered", time: "59 minutes ago" },
  { icon: "🛎️", text: "You have a bug that needs...", time: "12 hours ago" },
  { icon: "📡", text: "Andi Lane subscribed to you", time: "Today, 11:59 AM" },
];

const activities = [
  {
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    text: "You have a bug that needs...",
    time: "Just now",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    text: "Released a new version",
    time: "59 minutes ago",
  },
  {
    avatar:  "https://randomuser.me/api/portraits/women/10.jpg",
    text: "Submitted a bug",
    time: "12 hours ago",
  },
  {
    avatar:"https://randomuser.me/api/portraits/women/9.jpg",
    text: "Modified A data in Page X",
    time: "Today, 11:59 AM",
  },
  {
    avatar: "https://randomuser.me/api/portraits/men/11.jpg",
    text: "Deleted a page in Project X",
    time: "Feb 2, 2023",
  },
];

const contacts = [
  { name: "Natali Craig", avatar: "https://randomuser.me/api/portraits/women/6.jpg" },
  { name: "Drew Cano", avatar: "https://randomuser.me/api/portraits/men/7.jpg" },
  { name: "Orlando Diggs", avatar: "https://randomuser.me/api/portraits/men/8.jpg" },
  { name: "Andi Lane", avatar: "https://randomuser.me/api/portraits/women/9.jpg" },
  { name: "Kate Morrison", avatar: "https://randomuser.me/api/portraits/women/10.jpg" },
  { name: "Koray Okumus", avatar: "https://randomuser.me/api/portraits/men/11.jpg" },
];

export const Info = () => {
    
  return (
    <aside className="w-72 h-screen bg-white shadow-md p-4  hidden lg:block overflow-y-auto">
      <div className="text-md text-gray-600 font-semibold mb-3">Notifications</div>
      <ul className="space-y-4 mb-6">
        {notifications.map((item, index) => (
          <li key={index} className="flex items-start space-x-3 text-sm text-gray-700">
            <div className="text-lg">{item.icon}</div>
            <div>
              <div>{item.text}</div>
              <div className="text-xs text-gray-400">{item.time}</div>
            </div>
          </li>
        ))}
      </ul>

      <div className="text-md text-gray-600 font-semibold mb-3">Activities</div>
      <ul className="space-y-4 mb-6">
        {activities.map((item, index) => (
          <li key={index} className="flex items-start space-x-3 text-sm text-gray-700">
            <img src={item.avatar} alt="avatar" className="w-8 h-8 rounded-full" />
            <div>
              <div>{item.text}</div>
              <div className="text-xs text-gray-400">{item.time}</div>
            </div>
          </li>
        ))}
      </ul>

      <div className="text-md text-gray-600 font-semibold mb-3">Contacts</div>
      <ul className="space-y-4">
        {contacts.map((contact, index) => (
          <li key={index} className="flex items-center space-x-3 text-sm text-gray-800">
            <img src={contact.avatar} alt="avatar" className="w-8 h-8 rounded-full" />
            <span>{contact.name}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
};
