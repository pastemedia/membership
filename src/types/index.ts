export interface Member {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  membership_type: string | null;
  status: string;
  expiry_date: string | null;
  joined_at: string;
  updated_at: string;
}

export interface Payment {
  id: number;
  member_id: number;
  amount: number;
  payment_date: string;
  expiry_date_after: string;
}

export interface DashboardStats {
  expiringToday: number;
  expiringThisWeek: number;
  expired: number;
  renewed: number;
}

export interface Reminder {
  member_id: number;
  member_name: string;
  expiry_date: string;
  days_remaining: number;
}
