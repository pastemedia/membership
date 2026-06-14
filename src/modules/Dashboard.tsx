import React from 'react';
import { Users, CreditCard, Package, TrendingUp } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, Admin</h1>
        <p className="text-sidebar-fg mt-2">Here's what's happening with your printing business today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Members', value: '1,284', icon: Users, color: 'text-blue-500' },
          { label: 'Active Plans', value: '842', icon: CreditCard, color: 'text-green-500' },
          { label: 'Pending Orders', value: '43', icon: Package, color: 'text-orange-500' },
          { label: 'Monthly Revenue', value: '$12,840', icon: TrendingUp, color: 'text-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="card flex items-center gap-4">
            <div className={`p-3 rounded-xl bg-sidebar-hover ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-sidebar-fg">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border-subtle last:border-0">
                <div>
                  <p className="font-medium">Business Cards #ORD-{1000 + i}</p>
                  <p className="text-xs text-sidebar-fg">2 mins ago • Deluxe Matte</p>
                </div>
                <span className="px-2 py-1 bg-green-500/10 text-green-500 text-xs rounded-full font-medium">Completed</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold mb-4">New Members</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sidebar-hover flex items-center justify-center font-bold text-sm">
                  {['JD', 'AS', 'MK'][i]}
                </div>
                <div>
                  <p className="font-medium">{['John Doe', 'Alice Smith', 'Mark Knight'][i]}</p>
                  <p className="text-xs text-sidebar-fg">{['john@example.com', 'alice@proprint.com', 'mark@studio.io'][i]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
