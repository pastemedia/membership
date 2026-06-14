import React from 'react';
import { Search, Bell, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-border-subtle bg-sidebar-bg/80 backdrop-blur-md sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex-1 max-w-xl">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sidebar-fg group-focus-within:text-foreground transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search... (Ctrl+K)"
            className="w-full bg-sidebar-hover border-none rounded-lg py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-sidebar-active outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-4">
        <button className="btn-icon text-sidebar-fg relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-sidebar-bg"></span>
        </button>

        <button
          onClick={toggleTheme}
          className="btn-icon text-sidebar-fg"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border-2 border-border-subtle cursor-pointer" />
      </div>
    </header>
  );
};
