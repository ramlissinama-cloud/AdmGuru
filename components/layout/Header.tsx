
import React from 'react';
import { APP_NAME } from '../../constants';
import { Save, Menu, X } from 'lucide-react';

interface HeaderProps {
  fileName: string;
  isDirty: boolean;
  onSave: () => void;
  isSaving: boolean;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ fileName, isDirty, onSave, isSaving, isSidebarOpen, toggleSidebar }) => {
  return (
    <header className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={toggleSidebar} className="lg:hidden text-slate-600 dark:text-slate-300">
            {isSidebarOpen ? <X/> : <Menu />}
          </button>
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-blue-600 dark:text-blue-400 hidden sm:inline">{APP_NAME}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400 truncate">
              {fileName}
            </span>
          </div>
        </div>
        
        <button
          onClick={onSave}
          disabled={isSaving}
          className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 dark:focus:ring-offset-slate-800 ${
            isDirty 
            ? 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 animate-pulse' 
            : 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500'
          }`}
        >
          <Save size={18} />
          <span>{isSaving ? 'Menyimpan...' : (isDirty ? 'Simpan Perubahan' : 'Tersimpan')}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;