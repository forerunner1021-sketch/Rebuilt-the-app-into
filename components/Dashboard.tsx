import React from 'react';
import { DutySchedule, Reservation } from '../types';
import { User, Clock, Calendar, AlertCircle } from 'lucide-react';

interface DashboardProps {
  reservations: Reservation[];
  dutySchedule: DutySchedule[];
}

export const Dashboard: React.FC<DashboardProps> = ({ reservations, dutySchedule }) => {
  const today = new Date().toDateString();
  const activeDuty = dutySchedule.filter(d => new Date(d.date).toDateString() === today);
  const upcomingReservations = reservations
    .filter(r => new Date(r.startTime) >= new Date())
    .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
    .slice(0, 3);

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Welcome Card */}
        <div className="md:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6 bg-gradient-to-br from-indigo-50 to-white">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">欢迎回来, 张同学 👋</h1>
          <p className="text-gray-600">今天是 {new Date().toLocaleDateString('zh-CN')}，准备好开始创作了吗？</p>
          <div className="mt-6 flex space-x-4">
             <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">1号影棚空闲</span>
             </div>
             <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">2号影棚使用中</span>
             </div>
          </div>
        </div>

        {/* Duty Card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <User className="w-5 h-5 mr-2 text-indigo-600" />
            今日值班
          </h2>
          {activeDuty.length > 0 ? (
            <div className="space-y-4">
              {activeDuty.map(duty => (
                <div key={duty.id} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-0 last:pb-0">
                  <div className="bg-indigo-100 p-2 rounded-full">
                    <User className="w-4 h-4 text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{duty.personnelName}</p>
                    <p className="text-xs text-gray-500">{duty.shift}</p>
                    <p className="text-xs text-indigo-600 font-mono mt-1">{duty.phone}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-gray-500 text-sm">
              今日暂无排班信息
            </div>
          )}
        </div>
      </div>

      {/* Upcoming Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-800">即将开始的预约</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {upcomingReservations.length > 0 ? (
            upcomingReservations.map(res => (
              <div key={res.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <Calendar className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{res.studioName}</h3>
                      <p className="text-sm text-gray-600 mt-1">{res.purpose}</p>
                      <div className="flex items-center mt-2 text-xs text-gray-500 space-x-4">
                        <span className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {new Date(res.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} - {new Date(res.endTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium
                          ${res.status === 'APPROVED' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                        `}>
                          {res.status === 'APPROVED' ? '已通过' : '审核中'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">
                    查看详情
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <AlertCircle className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p>暂无预约记录</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};