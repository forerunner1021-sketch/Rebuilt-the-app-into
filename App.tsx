import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { ReservationList } from './components/ReservationList';
import { ReservationForm } from './components/ReservationForm';
import { EquipmentList } from './components/EquipmentList';
import { AdminPanel } from './components/AdminPanel';
import { MOCK_RESERVATIONS, MOCK_CURRENT_USER, MOCK_DUTY_SCHEDULE, MOCK_EQUIPMENT } from './constants';
import { Reservation } from './types';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [reservations, setReservations] = useState<Reservation[]>(MOCK_RESERVATIONS);
  
  const handleUpdateReservation = (updatedRes: Reservation) => {
    setReservations(prev => prev.map(r => r.id === updatedRes.id ? updatedRes : r));
  };

  const handleNewReservation = (newRes: Reservation) => {
    setReservations(prev => [newRes, ...prev]);
    setActiveTab('my-bookings');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard reservations={reservations} dutySchedule={MOCK_DUTY_SCHEDULE} />;
      case 'reserve':
        return <ReservationForm onSubmit={handleNewReservation} />;
      case 'my-bookings':
        return <ReservationList reservations={reservations} onUpdateReservation={handleUpdateReservation} />;
      case 'equipment':
        return <EquipmentList equipment={MOCK_EQUIPMENT} />;
      case 'admin':
        return <AdminPanel reservations={reservations} onUpdateReservation={handleUpdateReservation} dutySchedule={MOCK_DUTY_SCHEDULE} />;
      default:
        return <Dashboard reservations={reservations} dutySchedule={MOCK_DUTY_SCHEDULE} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={(tab) => { setActiveTab(tab); setIsMobileMenuOpen(false); }} 
        role={MOCK_CURRENT_USER.role} 
      />

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-20 flex justify-between items-center px-4 h-16">
        <div className="font-bold text-lg text-indigo-600">StudioLens</div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-gray-600">
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-10 bg-gray-800/50 pt-16">
           <div className="bg-white h-full w-64 p-4">
             {/* Re-using sidebar logic simplistically here for mobile */}
              <button onClick={() => {setActiveTab('dashboard'); setIsMobileMenuOpen(false)}} className="block w-full text-left py-3 px-4 mb-1 rounded bg-gray-50">概览</button>
              <button onClick={() => {setActiveTab('reserve'); setIsMobileMenuOpen(false)}} className="block w-full text-left py-3 px-4 mb-1 rounded hover:bg-gray-50">预约</button>
              <button onClick={() => {setActiveTab('my-bookings'); setIsMobileMenuOpen(false)}} className="block w-full text-left py-3 px-4 mb-1 rounded hover:bg-gray-50">我的</button>
              <button onClick={() => {setActiveTab('admin'); setIsMobileMenuOpen(false)}} className="block w-full text-left py-3 px-4 mb-1 rounded hover:bg-gray-50">管理</button>
           </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 md:ml-64 pt-16 md:pt-0 overflow-y-auto h-screen">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;