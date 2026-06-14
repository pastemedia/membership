import { useEffect, useState } from 'react';
import { getDashboardStats, getMembersWithReminders, updateMemberStatuses } from '../services/db';
import { DashboardStats, Reminder } from '../types';

export const Dashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [reminders, setReminders] = useState<Reminder[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      await updateMemberStatuses();
      const [s, r] = await Promise.all([
        getDashboardStats(),
        getMembersWithReminders()
      ]);
      setStats(s);
      setReminders(r);
    };
    fetchData();
  }, []);

  if (!stats) return <div>Loading dashboard...</div>;

  return (
    <div className="dashboard">
      <div className="widgets-grid">
        <div className="widget">
          <h3>Expiring Today</h3>
          <p className="stat">{stats.expiringToday}</p>
        </div>
        <div className="widget">
          <h3>Expiring This Week</h3>
          <p className="stat">{stats.expiringThisWeek}</p>
        </div>
        <div className="widget">
          <h3>Expired Members</h3>
          <p className="stat">{stats.expired}</p>
        </div>
        <div className="widget">
          <h3>Renewed (Last 30 Days)</h3>
          <p className="stat">{stats.renewed}</p>
        </div>
      </div>

      <div className="reminders-section">
        <h2>Reminders</h2>
        {reminders.length === 0 ? (
          <p>No reminders for today.</p>
        ) : (
          <ul className="reminder-list">
            {reminders.map((r, i) => (
              <li key={i} className={`reminder-item days-${r.days_remaining}`}>
                <strong>{r.member_name}</strong> -
                {r.days_remaining === 0 ? ' Expires today!' : ` Expires in ${r.days_remaining} days`}
                <span className="expiry-date">({new Date(r.expiry_date).toLocaleDateString()})</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
