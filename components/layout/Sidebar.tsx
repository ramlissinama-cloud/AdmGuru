
import React from 'react';
import { MENU_ITEMS } from '../../constants';
import type { ViewType } from '../../types';

interface SidebarProps {
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
  isSidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onSelectView, isSidebarOpen }) => {
  return (
    <aside className={`fixed top-0 left-0 h-full bg-white dark:bg-slate-800 shadow-lg z-50 w-64 lg:w-60 lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
      <nav className="p-4">
        <ul>
          {MENU_ITEMS.map((item) => (
            <li key={item.id} className="mb-1">
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  onSelectView(item.id);
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  currentView === item.id
                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300'
                    : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
