import React, { useState, useEffect } from 'react';
import { PlanList } from '../components/PlanList';
import { PlanForm } from '../components/PlanForm';
import { MembershipPlan } from '../types/plan';
import { planService } from '../services/planService';

export const PlanManager: React.FC = () => {
  const [plans, setPlans] = useState<MembershipPlan[]>([]);
  const [editingPlan, setEditingPlan] = useState<MembershipPlan | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPlans = async () => {
    setIsLoading(true);
    try {
      const data = await planService.getAllPlans();
      setPlans(data);
    } catch (error) {
      console.error('Failed to fetch plans:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSave = async (plan: MembershipPlan) => {
    try {
      if (plan.id) {
        await planService.updatePlan(plan);
      } else {
        await planService.createPlan(plan);
      }
      await fetchPlans();
      setEditingPlan(null);
      setIsCreating(false);
    } catch (error) {
      console.error('Failed to save plan:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this plan?')) {
      try {
        await planService.deletePlan(id);
        await fetchPlans();
      } catch (error) {
        console.error('Failed to delete plan:', error);
      }
    }
  };

  if (isLoading) {
    return <div className="p-8 text-center">Loading plans...</div>;
  }

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      {(isCreating || editingPlan) ? (
        <div className="max-w-2xl mx-auto">
          <PlanForm
            initialPlan={editingPlan || undefined}
            onSave={handleSave}
            onCancel={() => {
              setEditingPlan(null);
              setIsCreating(false);
            }}
          />
        </div>
      ) : (
        <PlanList
          plans={plans}
          onEdit={setEditingPlan}
          onDelete={handleDelete}
          onCreateNew={() => setIsCreating(true)}
        />
      )}
    </div>
  );
};
