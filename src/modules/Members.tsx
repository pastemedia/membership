import React from 'react';
import { Plus, Search, Filter, MoreVertical } from 'lucide-react';

const Members: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Members</h1>
          <p className="text-sidebar-fg mt-1">Manage your printing clients and membership status.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2">
          <Plus size={18} /> Add Member
        </button>
      </div>

      <div className="card !p-0 overflow-hidden">
        <div className="p-4 border-b border-border-subtle flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-sidebar-fg" size={18} />
            <input
              type="text"
              placeholder="Filter members..."
              className="w-full bg-sidebar-hover border-none rounded-lg py-2 pl-10 pr-4 text-sm outline-none"
            />
          </div>
          <button className="btn-icon border border-border-subtle flex items-center gap-2 px-3">
            <Filter size={18} /> <span className="text-sm font-medium">Filters</span>
          </button>
        </div>

        <table className="w-full text-left">
          <thead className="bg-sidebar-hover/50 text-sidebar-fg text-xs uppercase font-semibold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Plan</th>
              <th className="px-6 py-4">Joined</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {[1, 2, 3, 4, 5].map((_, i) => (
              <tr key={i} className="hover:bg-sidebar-hover/30 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-500 flex items-center justify-center font-bold text-xs">
                      M
                    </div>
                    <div>
                      <p className="font-medium">Member Name {i + 1}</p>
                      <p className="text-xs text-sidebar-fg">client{i}@example.com</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-0.5 bg-green-500/10 text-green-500 text-xs rounded-full font-medium">Active</span>
                </td>
                <td className="px-6 py-4 text-sm">Premium Print</td>
                <td className="px-6 py-4 text-sm text-sidebar-fg">Oct 12, 2023</td>
                <td className="px-6 py-4 text-right">
                  <button className="btn-icon opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Members;
