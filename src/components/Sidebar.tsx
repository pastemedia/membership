import { LayoutDashboard, Users, CreditCard, Clock, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: true },
    { icon: <Users size={20} />, label: 'Members', active: false },
    { icon: <CreditCard size={20} />, label: 'Payments', active: false },
    { icon: <Clock size={20} />, label: 'Plans', active: false },
    { icon: <Settings size={20} />, label: 'Settings', active: false },
  ];

  return (
    <div className="w-64 h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-wider text-blue-400">MEMBERSHIP</h1>
        <p className="text-xs text-slate-400 uppercase tracking-widest mt-1">Enterprise ERP</p>
      </div>

      <nav className="flex-1 mt-6">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`flex items-center px-6 py-4 cursor-pointer transition-colors ${
              item.active ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="ml-4 font-medium">{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="flex items-center text-slate-400 hover:text-white cursor-pointer">
          <LogOut size={20} />
          <span className="ml-4 font-medium">Logout</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
