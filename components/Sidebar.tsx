import React from 'react';
import { LayoutDashboard, FileText, TrendingUp, Users, Settings, Activity } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', label: '仪表盘', icon: LayoutDashboard },
    { id: 'reports', label: '智能验单', icon: FileText },
    { id: 'trends', label: '趋势分析', icon: TrendingUp },
    { id: 'family', label: '家人档案', icon: Users },
  ];

  return (
    <aside className="w-[260px] h-screen bg-white border-r border-slate-200 flex flex-col fixed left-0 top-0 z-10">
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <Activity className="w-8 h-8 text-blue-600 mr-2" />
        <span className="text-2xl font-bold text-slate-800 tracking-tight">TOrch</span>
      </div>

      <nav className="flex-1 py-6 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-600 rounded-lg hover:bg-slate-50">
          <Settings className="w-5 h-5 mr-3 text-slate-400" />
          系统设置
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;