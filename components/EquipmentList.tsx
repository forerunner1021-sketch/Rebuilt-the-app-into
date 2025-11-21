import React from 'react';
import { Equipment, EquipmentStatus } from '../types';
import { BatteryCharging, Wifi, Info } from 'lucide-react';

interface EquipmentListProps {
  equipment: Equipment[];
}

export const EquipmentList: React.FC<EquipmentListProps> = ({ equipment }) => {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">设备库</h2>
        <div className="flex space-x-2">
          <span className="flex items-center text-xs text-gray-500"><div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div> 可用</span>
          <span className="flex items-center text-xs text-gray-500"><div className="w-2 h-2 bg-yellow-500 rounded-full mr-1"></div> 已借出</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {equipment.map(item => (
          <div key={item.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
            <div className="relative h-48 overflow-hidden bg-gray-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              <div className="absolute top-2 right-2">
                <span className={`px-2 py-1 text-xs font-bold uppercase tracking-wide rounded-md shadow-sm
                  ${item.status === EquipmentStatus.AVAILABLE ? 'bg-white/90 text-green-700' : 
                    item.status === EquipmentStatus.BORROWED ? 'bg-gray-900/80 text-white' : 'bg-red-100 text-red-800'}
                `}>
                  {item.status === EquipmentStatus.AVAILABLE ? '可借用' : 
                   item.status === EquipmentStatus.BORROWED ? '已借出' : '维护中'}
                </span>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-gray-900 truncate">{item.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{item.type}</p>
              
              <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                <div className="flex space-x-2 text-gray-400">
                    <BatteryCharging className="w-4 h-4" />
                    <Wifi className="w-4 h-4" />
                </div>
                <button 
                  disabled={item.status !== EquipmentStatus.AVAILABLE}
                  className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors
                    ${item.status === EquipmentStatus.AVAILABLE 
                      ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' 
                      : 'bg-gray-50 text-gray-400 cursor-not-allowed'}
                  `}
                >
                  申请借用
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};