export interface Member {
  id: number;
  name: string;
  email: string;
  status: 'active' | 'expired' | 'pending';
  joinedDate: string;
}

export interface Membership {
  id: number;
  memberId: number;
  type: string;
  startDate: string;
  endDate: string;
  price: number;
  status: 'active' | 'expired' | 'pending';
}

export interface Payment {
  id: number;
  memberId: number;
  amount: number;
  status: 'paid' | 'pending';
  date: string;
}

export interface Activity {
  id: number;
  memberId: number;
  memberName: string;
  type: 'joined' | 'payment' | 'expired' | 'renewed';
  timestamp: string;
}

export interface DashboardStats {
  totalMembers: number;
  activeMemberships: number;
  expiredMemberships: number;
  monthlyRevenue: number;
  pendingPayments: number;
  growthData: { date: string; count: number }[];
  revenueData: { date: string; amount: number }[];
  recentActivity: Activity[];
}
