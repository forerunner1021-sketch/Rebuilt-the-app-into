import React, { useState } from 'react';
import { MOCK_EQUIPMENT } from '../constants';
import { ReservationStatus, EquipmentStatus } from '../types';
import { v4 as uuidv4 } from 'uuid'; // We'll simulate this since we can't add packages easily in prompt
// Simulating UUID for now
const generateId = () => Math.random().toString(36).substr(2, 9);

interface ReservationFormProps {
  onSubmit: (reservationData: any) => void;
}

export const ReservationForm: React.FC<ReservationFormProps> = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    studioName: '1号影棚 (绿幕)',
    date: '',
    startTime: '',
    endTime: '',
    purpose: '',
    selectedEquipment: [] as string[]
  });

  const availableEquipment = MOCK_EQUIPMENT.filter(e => e.status === EquipmentStatus.AVAILABLE);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const startDateTime = new Date(`${formData.date}T${formData.startTime}`).toISOString();
    const endDateTime = new Date(`${formData.date}T${formData.endTime}`).toISOString();

    const newReservation = {
      id: generateId(),
      userId: 'u1', // Current user
      userName: '张同学',
      studioName: formData.studioName,
      startTime: startDateTime,
      endTime: endDateTime,
      status: ReservationStatus.PENDING,
      purpose: formData.purpose,
      equipmentIds: formData.selectedEquipment,
      createdAt: new Date().toISOString()
    };

    onSubmit(newReservation);
  };

  const toggleEquipment = (id: string) => {
    setFormData(prev => ({
      ...prev,
      selectedEquipment: prev.selectedEquipment.includes(id) 
        ? prev.selectedEquipment.filter(eid => eid !== id)
        : [...prev.selectedEquipment, id]
    }));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">新建预约申请</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">选择影棚</label>
            <select 
              className="w-full rounded-lg border-gray-300 border px-4 py-2 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
              value={formData.studioName}
              onChange={e => setFormData({...formData, studioName: e.target.value})}
            >
              <option>1号影棚 (绿幕)</option>
              <option>2号影棚 (静物台)</option>
              <option>3号影棚 (实景空间)</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">日期</label>
              <input 
                type="date" 
                required
                className="w-full rounded-lg border-gray-300 border px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">开始时间</label>
              <input 
                type="time" 
                required
                className="w-full rounded-lg border-gray-300 border px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.startTime}
                onChange={e => setFormData({...formData, startTime: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">结束时间</label>
              <input 
                type="time" 
                required
                className="w-full rounded-lg border-gray-300 border px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                value={formData.endTime}
                onChange={e => setFormData({...formData, endTime: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">拍摄用途</label>
            <textarea 
              required
              rows={3}
              placeholder="请简要描述拍摄内容（如：期末微电影作业《光》场景二）"
              className="w-full rounded-lg border-gray-300 border px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
              value={formData.purpose}
              onChange={e => setFormData({...formData, purpose: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">附加设备借用</label>
            <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto p-2 border border-gray-200 rounded-lg bg-gray-50">
              {availableEquipment.map(eq => (
                <div 
                  key={eq.id} 
                  onClick={() => toggleEquipment(eq.id)}
                  className={`flex items-center p-2 rounded-md cursor-pointer border transition-all ${
                    formData.selectedEquipment.includes(eq.id)
                      ? 'bg-indigo-50 border-indigo-300 ring-1 ring-indigo-500'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input 
                    type="checkbox" 
                    checked={formData.selectedEquipment.includes(eq.id)}
                    readOnly
                    className="h-4 w-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{eq.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex justify-end">
             <button 
               type="submit"
               className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all transform hover:-translate-y-0.5"
             >
               提交申请
             </button>
          </div>
        </form>
      </div>
    </div>
  );
};