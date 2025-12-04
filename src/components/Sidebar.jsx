import React from "react";
import {
  LayoutDashboard,
  CheckCircle,
  Circle,
  List,
  BarChart3,
} from "lucide-react";
import ExportImport from "./ExportImport";

const Sidebar = ({ filter, setFilter, isOpen = false }) => {
  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "all", label: "All Tasks", icon: LayoutDashboard },
    { id: "active", label: "Active", icon: Circle },
    { id: "completed", label: "Completed", icon: CheckCircle },
  ];

  return (
    <div
      className={`w-64 bg-gray-900 text-white h-screen p-4  md:block flex flex-col ${
        isOpen ? "block" : "hidden"
      }`}
    >
      <div className="flex items-center gap-2 mb-8 px-2">
        <List className="w-8 h-8 text-blue-500" />
        <h1 className="text-xl font-bold">TaskTracker</h1>
      </div>
      <nav className="flex-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setFilter(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
              filter === item.id
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="border-t border-gray-800 pt-4">
        <ExportImport />
      </div>
    </div>
  );
};

export default Sidebar;
