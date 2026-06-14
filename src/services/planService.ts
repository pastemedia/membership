import { getDb } from './db';
import { MembershipPlan } from '../types/plan';

export const planService = {
  async getAllPlans(): Promise<MembershipPlan[]> {
    const db = await getDb();
    const plans: MembershipPlan[] = await db.select('SELECT * FROM membership_plans');

    for (const plan of plans) {
      plan.benefits = await db.select(
        'SELECT * FROM plan_benefits WHERE plan_id = ?',
        [plan.id]
      );
    }

    return plans;
  },

  async createPlan(plan: MembershipPlan): Promise<number> {
    const db = await getDb();
    const result = await db.execute(
      'INSERT INTO membership_plans (name, duration, price) VALUES (?, ?, ?)',
      [plan.name, plan.duration, plan.price]
    );

    const planId = result.lastInsertId!;

    if (plan.benefits && plan.benefits.length > 0) {
      for (const benefit of plan.benefits) {
        await db.execute(
          'INSERT INTO plan_benefits (plan_id, benefit_type, value) VALUES (?, ?, ?)',
          [planId, benefit.benefit_type, benefit.value]
        );
      }
    }

    return planId;
  },

  async updatePlan(plan: MembershipPlan): Promise<void> {
    const db = await getDb();
    if (!plan.id) throw new Error('Plan ID is required for update');

    await db.execute(
      'UPDATE membership_plans SET name = ?, duration = ?, price = ? WHERE id = ?',
      [plan.name, plan.duration, plan.price, plan.id]
    );

    // Simplest way to update benefits: delete and recreate
    await db.execute('DELETE FROM plan_benefits WHERE plan_id = ?', [plan.id]);

    if (plan.benefits && plan.benefits.length > 0) {
      for (const benefit of plan.benefits) {
        await db.execute(
          'INSERT INTO plan_benefits (plan_id, benefit_type, value) VALUES (?, ?, ?)',
          [plan.id, benefit.benefit_type, benefit.value]
        );
      }
    }
  },

  async deletePlan(id: number): Promise<void> {
    const db = await getDb();
    // Benefits will be deleted by ON DELETE CASCADE
    await db.execute('DELETE FROM membership_plans WHERE id = ?', [id]);
  }
};
