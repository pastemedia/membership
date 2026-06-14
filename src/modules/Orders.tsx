import React from 'react';
const Orders: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="card">
        <h4 className="font-semibold mb-2 text-indigo-500">In Production</h4>
        <p className="text-3xl font-bold">12</p>
      </div>
      <div className="card">
        <h4 className="font-semibold mb-2 text-amber-500">Awaiting Proof</h4>
        <p className="text-3xl font-bold">5</p>
      </div>
      <div className="card">
        <h4 className="font-semibold mb-2 text-green-500">Ready for Pickup</h4>
        <p className="text-3xl font-bold">8</p>
      </div>
    </div>
    <div className="card">
        <p className="text-sidebar-fg">Active printing orders and queue management.</p>
    </div>
  </div>
);
export default Orders;
