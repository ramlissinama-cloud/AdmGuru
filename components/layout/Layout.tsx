
import React, { useState } from 'react';
import Header from './Header';
import Sidebar from './Sidebar';
import type { ViewType } from '../../types';

interface LayoutProps {
  children: React.ReactNode;
  fileName: string;
  isDirty: boolean;
  onSave: () => void;
  isSaving: boolean;
  currentView: ViewType;
  onSelectView: (view: ViewType) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, fileName, isDirty, onSave, isSaving, currentView, onSelectView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900">
      <Sidebar 
        currentView={currentView} 
        onSelectView={(view) => {
          onSelectView(view);
          setIsSidebarOpen(false);
        }} 
        isSidebarOpen={isSidebarOpen}
      />
      
      {isSidebarOpen && <div onClick={toggleSidebar} className="fixed inset-0 bg-black/50 z-40 lg:hidden"></div>}

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header
          fileName={fileName}
          isDirty={isDirty}
          onSave={onSave}
          isSaving={isSaving}
          isSidebarOpen={isSidebarOpen}
          toggleSidebar={toggleSidebar}
        />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
