import React from 'react';
import { Activity as ActivityType } from '../types';
import { UserPlus, CreditCard, AlertCircle, RefreshCw } from 'lucide-react';

interface ActivityListProps {
  activities: ActivityType[];
}

const ActivityList: React.FC<ActivityListProps> = ({ activities }) => {
  const getIcon = (type: string) => {
    switch (type) {
      case 'joined': return <UserPlus className="text-blue-500" size={16} />;
      case 'payment': return <CreditCard className="text-green-500" size={16} />;
      case 'expired': return <AlertCircle className="text-red-500" size={16} />;
      case 'renewed': return <RefreshCw className="text-purple-500" size={16} />;
      default: return <UserPlus className="text-slate-500" size={16} />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm mt-6">
      <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Activity</h3>
      <div className="space-y-6">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-center">
            <div className="p-2 rounded-full bg-slate-50 mr-4">
              {getIcon(activity.type)}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">
                <span className="font-bold">{activity.memberName}</span> {activity.type === 'joined' ? 'joined as a new member' :
                                                                        activity.type === 'payment' ? 'made a subscription payment' :
                                                                        activity.type === 'expired' ? 'membership has expired' :
                                                                        'renewed their membership'}
              </p>
              <p className="text-xs text-slate-500">{activity.timestamp}</p>
            </div>
            <div className="text-xs font-semibold text-slate-400 uppercase">
              {activity.type}
            </div>
          </div>
        ))}
        {activities.length === 0 && (
          <p className="text-center text-slate-500 py-4">No recent activity found.</p>
        )}
      </div>
    </div>
  );
};

export default ActivityList;
