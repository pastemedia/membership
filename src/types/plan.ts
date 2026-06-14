export type DurationType = 'Monthly' | 'Quarterly' | 'Yearly' | 'Custom';

export interface PlanBenefit {
  id?: number;
  plan_id: number;
  benefit_type: 'Free designs' | 'Discount %' | 'Priority printing' | 'Delivery benefits' | 'Support level';
  value: string;
}

export interface MembershipPlan {
  id?: number;
  name: string;
  duration: DurationType;
  price: number;
  benefits?: PlanBenefit[];
}
