import React from 'react';
import { MembershipPlan } from '../types/plan';

interface PlanListProps {
  plans: MembershipPlan[];
  onEdit: (plan: MembershipPlan) => void;
  onDelete: (id: number) => void;
  onCreateNew: () => void;
}

export const PlanList: React.FC<PlanListProps> = ({ plans, onEdit, onDelete, onCreateNew }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">Membership Plans</h2>
        <button
          onClick={onCreateNew}
          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
        >
          Add New Plan
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="border rounded-xl p-6 bg-white shadow-sm hover:shadow-md transition">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{plan.name}</h3>
                <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                  {plan.duration}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900">${plan.price}</p>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Benefits</h4>
              <ul className="space-y-1">
                {plan.benefits && plan.benefits.length > 0 ? (
                  plan.benefits.map((benefit, i) => (
                    <li key={i} className="text-gray-700 text-sm flex items-center">
                      <span className="text-green-500 mr-2">✓</span>
                      <span className="font-medium">{benefit.benefit_type}:</span> {benefit.value}
                    </li>
                  ))
                ) : (
                  <li className="text-gray-400 text-sm italic">No benefits listed</li>
                )}
              </ul>
            </div>

            <div className="flex space-x-2 border-t pt-4">
              <button
                onClick={() => onEdit(plan)}
                className="flex-1 text-sm text-blue-600 font-semibold py-1 hover:bg-blue-50 rounded transition"
              >
                Edit
              </button>
              <button
                onClick={() => plan.id && onDelete(plan.id)}
                className="flex-1 text-sm text-red-600 font-semibold py-1 hover:bg-red-50 rounded transition"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {plans.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
          <p className="text-gray-500">No membership plans yet. Create your first one!</p>
        </div>
      )}
    </div>
  );
};
