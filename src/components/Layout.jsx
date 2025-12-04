import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { Menu } from "lucide-react";

const Layout = ({ children }) => {
  const [filter, setFilter] = useState("all");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 ">
      <Sidebar filter={filter} setFilter={setFilter} />

      {/* Mobile Header */}
      <div className="md:hidden fixed left-0 z-30 top-0 w-full h-16 bg-gray-900 text-white px-4 z-10 flex items-center justify-between">
        <h1 className="text-xl font-bold">TaskTracker</h1>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="bg-gray-900 w-64 h-full p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar
              filter={filter}
              setFilter={(f) => {
                setFilter(f);
                setIsMobileMenuOpen(false);
              }}
            />
          </div>
        </div>
      )}

      <main className="flex-1 flex flex-col overflow-hidden pt-16 md:pt-0">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, { filter });
          }
          return child;
        })}
      </main>
    </div>
  );
};

export default Layout;
