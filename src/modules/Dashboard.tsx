import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import Charts from '../components/Charts';
import ActivityList from '../components/ActivityList';
import { useDashboardData } from '../hooks/useDashboardData';
import { Users, UserCheck, UserX, DollarSign, Clock, Search, Bell } from 'lucide-react';

const Dashboard = () => {
  const { data, loading, error } = useDashboardData();

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50 text-red-600">
        {error || 'Something went wrong'}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center bg-slate-100 px-3 py-2 rounded-lg w-96">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search members, invoices..."
              className="bg-transparent border-none outline-none ml-2 text-sm w-full text-slate-700"
            />
          </div>

          <div className="flex items-center space-x-6">
            <button className="relative text-slate-400 hover:text-slate-600">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center space-x-3 border-l border-slate-200 pl-6">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                JD
              </div>
              <span className="text-sm font-semibold text-slate-700">John Doe</span>
            </div>
          </div>
        </header>

        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
            <p className="text-slate-500">Welcome back, here's what's happening with your memberships today.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <StatCard
              title="Total Members"
              value={data.totalMembers}
              icon={<Users size={20} className="text-blue-600" />}
              trend={{ value: '+12%', positive: true }}
              color="bg-blue-600"
            />
            <StatCard
              title="Active Memberships"
              value={data.activeMemberships}
              icon={<UserCheck size={20} className="text-green-600" />}
              trend={{ value: '+5%', positive: true }}
              color="bg-green-600"
            />
            <StatCard
              title="Expired Memberships"
              value={data.expiredMemberships}
              icon={<UserX size={20} className="text-red-600" />}
              trend={{ value: '-2%', positive: false }}
              color="bg-red-600"
            />
            <StatCard
              title="Monthly Revenue"
              value={`$${data.monthlyRevenue.toFixed(2)}`}
              icon={<DollarSign size={20} className="text-emerald-600" />}
              trend={{ value: '+18%', positive: true }}
              color="bg-emerald-600"
            />
            <StatCard
              title="Pending Payments"
              value={`$${data.pendingPayments.toFixed(2)}`}
              icon={<Clock size={20} className="text-amber-600" />}
              trend={{ value: 'Action Required', positive: false }}
              color="bg-amber-600"
            />
          </div>

          <Charts growthData={data.growthData} revenueData={data.revenueData} />

          <ActivityList activities={data.recentActivity} />
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
