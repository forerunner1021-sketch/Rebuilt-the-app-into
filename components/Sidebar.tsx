import React from 'react';
import { LayoutDashboard, CalendarPlus, Camera, CheckSquare, Package, ShieldAlert } from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, role }) => {
  const menuItems = [
    { id: 'dashboard', label: '概览', icon: LayoutDashboard, roles: [UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN] },
    { id: 'reserve', label: '预约申请', icon: CalendarPlus, roles: [UserRole.STUDENT, UserRole.TEACHER] },
    { id: 'my-bookings', label: '我的预约', icon: CheckSquare, roles: [UserRole.STUDENT, UserRole.TEACHER] },
    { id: 'equipment', label: '器材借用', icon: Package, roles: [UserRole.STUDENT, UserRole.TEACHER, UserRole.ADMIN] },
    { id: 'admin', label: '后台管理', icon: ShieldAlert, roles: [UserRole.ADMIN, UserRole.TEACHER] },
  ];

  return (
    <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 z-10">
      <div className="flex items-center justify-center h-16 border-b border-gray-200 bg-indigo-600">
        <div className="flex items-center space-x-2 text-white">
          <Camera className="w-6 h-6" />
          <span className="text-lg font-bold tracking-wide">StudioLens</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-2 space-y-1">
          {menuItems.map((item) => {
            if (!item.roles.includes(role)) return null;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group flex items-center w-full px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon
                  className={`mr-3 flex-shrink-0 h-5 w-5 transition-colors duration-200 ${
                    isActive ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-500'
                  }`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center">
          <img
            className="h-8 w-8 rounded-full"
            src="https://picsum.photos/100/100"
            alt="User"
          />
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">张同学</p>
            <p className="text-xs text-gray-500">数字媒体系</p>
          </div>
        </div>
      </div>
    </div>
  );
};