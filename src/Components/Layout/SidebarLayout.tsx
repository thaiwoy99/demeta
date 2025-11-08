'use client';

import { useState, createContext, useContext } from 'react';
import Sidebar from './Sidebar';


const SidebarContext = createContext({
  isCollapsed: false,
  setIsCollapsed: (value: boolean) => {},
});

export const useSidebar = () => useContext(SidebarContext);

export default function SidebarLayout({ children }: { children: React.ReactNode }) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <SidebarContext.Provider value={{ isCollapsed, setIsCollapsed }}>
      <div className=" min-h-screen">
        <Sidebar />
        <main 
          className={`
            min-h-screen overflow-auto transition-all duration-300
            ${isCollapsed ? 'ml-20' : 'ml-50'}
          `}
        >
          {children}
        </main>
      </div>
    </SidebarContext.Provider>
  );
}