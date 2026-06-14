import React from 'react';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Receipt,
  Package,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export type View = 'dashboard' | 'members' | 'plans' | 'payments' | 'orders' | 'reports' | 'settings';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
}

const navItems: { id: View; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'members', label: 'Members', icon: Users },
  { id: 'plans', label: 'Plans', icon: CreditCard },
  { id: 'payments', label: 'Payments', icon: Receipt },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, collapsed, setCollapsed }) => {
  return (
    <aside
      className={cn(
        "h-screen bg-sidebar-bg border-r border-border-subtle flex flex-col transition-all duration-300 ease-in-out z-20",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="h-16 flex items-center px-6 border-b border-border-subtle">
        {!collapsed && <span className="font-bold text-xl tracking-tight text-foreground truncate">Omega ERP</span>}
        {collapsed && <span className="font-bold text-xl mx-auto text-foreground">O</span>}
      </div>

      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={cn(
                "sidebar-link w-full",
                isActive && "active",
                collapsed && "justify-center px-0"
              )}
              title={collapsed ? item.label : undefined}
            >
              <Icon size={20} className={cn(isActive ? "text-foreground" : "text-sidebar-fg")} />
              {!collapsed && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border-subtle">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="btn-icon w-full flex items-center justify-center text-sidebar-fg"
        >
          {collapsed ? <ChevronRight size={20} /> : <div className="flex items-center gap-2"><ChevronLeft size={20} /> <span>Collapse</span></div>}
        </button>
      </div>
    </aside>
  );
};
