import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Settings: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6 max-w-4xl">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>

      <div className="card space-y-8">
        <section>
          <h3 className="text-lg font-semibold mb-4">Appearance</h3>
          <div className="flex items-center justify-between p-4 bg-sidebar-hover rounded-xl">
            <div>
              <p className="font-medium">Theme Mode</p>
              <p className="text-sm text-sidebar-fg">Switch between light and dark mode</p>
            </div>
            <button
              onClick={toggleTheme}
              className="bg-sidebar-active px-4 py-2 rounded-lg text-sm font-semibold capitalize"
            >
              {theme} Mode
            </button>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-semibold mb-4">Account</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-sidebar-fg">Organization Name</label>
                <input type="text" defaultValue="Omega Offset Printers" className="w-full bg-sidebar-hover border-none rounded-lg p-2 text-sm" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold uppercase text-sidebar-fg">Contact Email</label>
                <input type="email" defaultValue="admin@omegaerp.com" className="w-full bg-sidebar-hover border-none rounded-lg p-2 text-sm" />
              </div>
            </div>
          </div>
        </section>

        <div className="pt-6 border-t border-border-subtle flex justify-end">
            <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                Save Changes
            </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
