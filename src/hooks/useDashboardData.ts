import { useState, useEffect } from 'react';
import { getDb } from '../services/db';
import { DashboardStats, Activity } from '../types';

export const useDashboardData = () => {
  const [data, setData] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Check if we are running in Tauri
        const isTauri = !!(window as any).__TAURI_INTERNALS__;

        if (isTauri) {
          const db = await getDb();

          const totalMembersResult: any[] = await db.select('SELECT COUNT(*) as count FROM members');
          const activeMembershipsResult: any[] = await db.select('SELECT COUNT(*) as count FROM memberships WHERE status = "active"');
          const expiredMembershipsResult: any[] = await db.select('SELECT COUNT(*) as count FROM memberships WHERE status = "expired"');
          const monthlyRevenueResult: any[] = await db.select('SELECT SUM(amount) as total FROM payments WHERE status = "paid" AND date >= date("now", "start of month")');
          const pendingPaymentsResult: any[] = await db.select('SELECT SUM(amount) as total FROM payments WHERE status = "pending"');

          const recentActivity: Activity[] = await db.select(`
            SELECT a.id, a.member_id as memberId, m.name as memberName, a.type, a.timestamp
            FROM activities a
            JOIN members m ON a.member_id = m.id
            ORDER BY a.timestamp DESC
            LIMIT 10
          `);

          const growthData = [
            { date: '2025-01', count: 10 },
            { date: '2025-02', count: 25 },
            { date: '2025-03', count: 45 },
            { date: '2025-04', count: 60 },
            { date: '2025-05', count: 85 },
          ];

          const revenueData = [
            { date: '2025-01', amount: 1200 },
            { date: '2025-02', amount: 2100 },
            { date: '2025-03', amount: 1800 },
            { date: '2025-04', amount: 3200 },
            { date: '2025-05', amount: 4500 },
          ];

          setData({
            totalMembers: totalMembersResult[0].count,
            activeMemberships: activeMembershipsResult[0].count,
            expiredMemberships: expiredMembershipsResult[0].count,
            monthlyRevenue: monthlyRevenueResult[0].total || 0,
            pendingPayments: pendingPaymentsResult[0].total || 0,
            growthData,
            revenueData,
            recentActivity
          });
        } else {
          // Fallback to mock data for development/verification
          setData({
            totalMembers: 1250,
            activeMemberships: 842,
            expiredMemberships: 156,
            monthlyRevenue: 12450.00,
            pendingPayments: 450.00,
            growthData: [
              { date: '2025-01', count: 800 },
              { date: '2025-02', count: 950 },
              { date: '2025-03', count: 1100 },
              { date: '2025-04', count: 1150 },
              { date: '2025-05', count: 1250 },
            ],
            revenueData: [
              { date: '2025-01', amount: 8500 },
              { date: '2025-02', amount: 10200 },
              { date: '2025-03', amount: 9800 },
              { date: '2025-04', amount: 11500 },
              { date: '2025-05', amount: 12450 },
            ],
            recentActivity: [
              { id: 1, memberId: 101, memberName: 'Emma Thompson', type: 'joined', timestamp: '2 minutes ago' },
              { id: 2, memberId: 102, memberName: 'Liam Neeson', type: 'payment', timestamp: '15 minutes ago' },
              { id: 3, memberId: 103, memberName: 'Scarlett Johansson', type: 'renewed', timestamp: '1 hour ago' },
              { id: 4, memberId: 104, memberName: 'Robert Downey Jr.', type: 'expired', timestamp: '3 hours ago' },
            ]
          });
        }
      } catch (err) {
        console.error(err);
        setError('Failed to fetch dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};
