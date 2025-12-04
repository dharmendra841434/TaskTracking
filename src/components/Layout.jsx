import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { List, Menu } from "lucide-react";

const Layout = ({ children }) => {
  const [filter, setFilter] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100 ">
      <Sidebar filter={filter} setFilter={setFilter} />

      {/* Mobile Header */}
      <div className="md:hidden fixed left-0  top-0 w-full h-16 bg-gray-900 text-white px-4 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2  px-2">
          <List className="w-8 h-8 text-blue-500" />
          <h1 className="text-xl font-bold">TaskTracker</h1>
        </div>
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
            className="bg-red-900 w-64 h-full z-50  "
            onClick={(e) => e.stopPropagation()}
          >
            {/* <h2 className="text-white text-center">Dharmendra Kumar</h2> */}
            <Sidebar
              filter={filter}
              isOpen={isMobileMenuOpen}
              setFilter={(f) => {
                setFilter(f);
                setIsMobileMenuOpen(false);
              }}
            />
          </div>
        </div>
      )}

      <main className="flex-1 flex flex-col overflow-hidden pt-12 md:pt-0">
        {typeof children === "function"
          ? children({ filter })
          : React.Children.map(children, (child) => {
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
