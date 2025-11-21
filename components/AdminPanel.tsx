import React from 'react';
import { Reservation, ReservationStatus, DutySchedule } from '../types';
import { Check, X, AlertTriangle, Calendar } from 'lucide-react';

interface AdminPanelProps {
  reservations: Reservation[];
  onUpdateReservation: (updated: Reservation) => void;
  dutySchedule: DutySchedule[];
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ reservations, onUpdateReservation, dutySchedule }) => {
  const pendingReservations = reservations.filter(r => r.status === ReservationStatus.PENDING);
  const issueReservations = reservations.filter(r => r.status === ReservationStatus.ISSUE_REPORTED);

  const handleApproval = (res: Reservation, approved: boolean) => {
    onUpdateReservation({
      ...res,
      status: approved ? ReservationStatus.APPROVED : ReservationStatus.REJECTED
    });
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">后台管理控制台</h1>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          排班管理
        </button>
      </div>

      {/* Pending Approvals */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-indigo-600" />
            待审批预约 ({pendingReservations.length})
          </h2>
        </div>
        <div className="divide-y divide-gray-100">
          {pendingReservations.length > 0 ? (
            pendingReservations.map(res => (
              <div key={res.id} className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3">
                    <span className="font-medium text-gray-900">{res.userName}</span>
                    <span className="text-gray-400">|</span>
                    <span className="text-gray-600">{res.studioName}</span>
                  </div>
                  <p className="text-sm text-gray-500 mt-1">{res.purpose}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(res.startTime).toLocaleString()} - {new Date(res.endTime).toLocaleString()}
                  </p>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleApproval(res, true)}
                    className="flex items-center px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
                  >
                    <Check className="w-4 h-4 mr-1.5" />
                    通过
                  </button>
                  <button 
                    onClick={() => handleApproval(res, false)}
                    className="flex items-center px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                  >
                    <X className="w-4 h-4 mr-1.5" />
                    拒绝
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-400">暂无待审批项</div>
          )}
        </div>
      </div>

      {/* Exception / Issues */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
         <div className="px-6 py-4 border-b border-gray-100 bg-red-50">
          <h2 className="text-lg font-semibold text-red-800 flex items-center">
            <AlertTriangle className="w-5 h-5 mr-2" />
            异常记录 / 报修
          </h2>
        </div>
         <div className="p-6">
            {issueReservations.length > 0 ? (
              <div>List Issues Here</div>
            ) : (
              <p className="text-gray-500 text-sm">暂无未处理的异常记录。</p>
            )}
         </div>
      </div>

      {/* Duty Roster Table (Read-only for demo) */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
           <h2 className="text-lg font-semibold text-gray-800">本周值班表</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">日期</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">值班人员</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">时段</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">联系方式</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {dutySchedule.map(duty => (
                <tr key={duty.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(duty.date).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 font-medium">
                    {duty.personnelName}
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {duty.shift}
                  </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {duty.phone}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};