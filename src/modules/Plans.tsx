import React from 'react';
import { Check } from 'lucide-react';

const Plans: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold tracking-tight">Membership Plans</h1>
        <p className="text-sidebar-fg mt-4 text-lg">Choose the right tier for your professional printing needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: 'Basic', price: '$29', features: ['100 Free Business Cards', '10% Discount on Bulk', 'Email Support'] },
          { name: 'Professional', price: '$99', features: ['500 Free Business Cards', '25% Discount on Bulk', 'Priority Support', 'Custom Templates'], popular: true },
          { name: 'Enterprise', price: '$249', features: ['Unlimited Business Cards', '40% Discount on Bulk', 'Dedicated Manager', 'API Access'] },
        ].map((plan, i) => (
          <div key={i} className={`card flex flex-col ${plan.popular ? 'ring-2 ring-indigo-500 scale-105 z-10' : ''}`}>
            {plan.popular && (
              <span className="bg-indigo-500 text-white text-[10px] uppercase font-bold px-3 py-1 rounded-full w-fit mb-4">Most Popular</span>
            )}
            <h3 className="text-xl font-bold">{plan.name}</h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-4xl font-bold">{plan.price}</span>
              <span className="text-sidebar-fg">/month</span>
            </div>

            <ul className="mt-8 space-y-4 flex-1">
              {plan.features.map((feature, j) => (
                <li key={j} className="flex items-center gap-3 text-sm">
                  <Check size={16} className="text-indigo-500" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`mt-8 w-full py-2.5 rounded-lg font-semibold transition-all ${plan.popular ? 'bg-indigo-500 text-white hover:bg-indigo-600 shadow-lg shadow-indigo-500/20' : 'bg-sidebar-hover hover:bg-sidebar-active'}`}>
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
