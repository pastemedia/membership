import React, { useState } from 'react';
import { MembershipPlan, PlanBenefit, DurationType } from '../types/plan';

interface PlanFormProps {
  initialPlan?: MembershipPlan;
  onSave: (plan: MembershipPlan) => void;
  onCancel: () => void;
}

const BENEFIT_TYPES: PlanBenefit['benefit_type'][] = [
  'Free designs',
  'Discount %',
  'Priority printing',
  'Delivery benefits',
  'Support level'
];

const DURATIONS: DurationType[] = ['Monthly', 'Quarterly', 'Yearly', 'Custom'];

export const PlanForm: React.FC<PlanFormProps> = ({ initialPlan, onSave, onCancel }) => {
  const [name, setName] = useState(initialPlan?.name || '');
  const [duration, setDuration] = useState<DurationType>(initialPlan?.duration || 'Monthly');
  const [price, setPrice] = useState(initialPlan?.price.toString() || '0');
  const [benefits, setBenefits] = useState<Partial<PlanBenefit>[]>(
    initialPlan?.benefits || []
  );

  const handleAddBenefit = () => {
    setBenefits([...benefits, { benefit_type: 'Free designs', value: '' }]);
  };

  const handleBenefitChange = (index: number, field: keyof PlanBenefit, value: string) => {
    const newBenefits = [...benefits];
    newBenefits[index] = { ...newBenefits[index], [field]: value };
    setBenefits(newBenefits);
  };

  const handleRemoveBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      id: initialPlan?.id,
      name,
      duration,
      price: parseFloat(price),
      benefits: benefits as PlanBenefit[]
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 p-4 border rounded-lg bg-white shadow-sm">
      <h2 className="text-xl font-bold text-gray-800">
        {initialPlan ? 'Edit Membership Plan' : 'Create New Membership Plan'}
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-700">Plan Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Gold"
          required
          className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Duration</label>
        <select
          value={duration}
          onChange={(e) => setDuration(e.target.value as DurationType)}
          className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
        >
          {DURATIONS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Price</label>
        <input
          type="number"
          step="0.01"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
          className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-blue-500 focus:border-blue-500 shadow-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Benefits</label>
        {benefits.map((benefit, index) => (
          <div key={index} className="flex space-x-2 mb-2 items-center bg-gray-50 p-2 rounded">
            <select
              value={benefit.benefit_type}
              onChange={(e) => handleBenefitChange(index, 'benefit_type', e.target.value)}
              className="block w-1/3 rounded-md border-gray-300 border p-1"
            >
              {BENEFIT_TYPES.map((bt) => (
                <option key={bt} value={bt}>{bt}</option>
              ))}
            </select>
            <input
              type="text"
              value={benefit.value}
              onChange={(e) => handleBenefitChange(index, 'value', e.target.value)}
              placeholder="Value"
              className="block w-1/2 rounded-md border-gray-300 border p-1"
            />
            <button
              type="button"
              onClick={() => handleRemoveBenefit(index)}
              className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition"
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={handleAddBenefit}
          className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium"
        >
          + Add Benefit
        </button>
      </div>

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          {initialPlan ? 'Update Plan' : 'Create Plan'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};
