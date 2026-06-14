import React from 'react';
const Reports: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
    <div className="card h-64 flex items-end gap-2 px-4">
        {[40, 70, 45, 90, 65, 80, 50, 95, 60, 75, 85, 100].map((h, i) => (
            <div key={i} className="flex-1 bg-indigo-500/20 hover:bg-indigo-500 rounded-t-sm transition-colors" style={{ height: `${h}%` }} title={`Month ${i+1}: ${h}%`} />
        ))}
    </div>
    <div className="card">
        <p className="text-sidebar-fg">Detailed analytics and business growth reports.</p>
    </div>
  </div>
);
export default Reports;
