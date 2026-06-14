import React from 'react';
const Payments: React.FC = () => (
  <div className="space-y-6">
    <h1 className="text-3xl font-bold tracking-tight">Payments</h1>
    <div className="card">
      <p className="text-sidebar-fg">Payment history and invoice management module.</p>
      <div className="mt-8 border rounded-lg overflow-hidden border-border-subtle">
        <div className="bg-sidebar-hover p-4 grid grid-cols-4 font-semibold text-xs uppercase tracking-wider">
          <span>Date</span>
          <span>Invoice</span>
          <span>Amount</span>
          <span>Status</span>
        </div>
        {[1,2,3].map(i => (
          <div key={i} className="p-4 grid grid-cols-4 border-t border-border-subtle items-center text-sm">
            <span>May {10+i}, 2024</span>
            <span className="font-mono">INV-2024-00{i}</span>
            <span className="font-bold">$129.00</span>
            <span className="text-green-500 font-medium">Paid</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);
export default Payments;
