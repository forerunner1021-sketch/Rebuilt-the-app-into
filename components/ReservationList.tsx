import React, { useState } from 'react';
import { Reservation, ReservationStatus } from '../types';
import { analyzeStudioImage } from '../services/geminiService';
import { Camera, Loader2, Sparkles, CheckCircle, AlertTriangle } from 'lucide-react';

interface ReservationListProps {
  reservations: Reservation[];
  onUpdateReservation: (updated: Reservation) => void;
}

export const ReservationList: React.FC<ReservationListProps> = ({ reservations, onUpdateReservation }) => {
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  // Filter for active/upcoming only for simplicity in this view
  const myReservations = reservations.filter(r => 
    [ReservationStatus.APPROVED, ReservationStatus.IN_USE, ReservationStatus.PENDING].includes(r.status)
  );

  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>, 
    reservation: Reservation, 
    type: 'CHECK_IN' | 'CHECK_OUT'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingId(reservation.id);
    setAnalyzing(true);

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      
      // Call Gemini API
      const analysis = await analyzeStudioImage(base64, type);

      const updatedRes: Reservation = {
        ...reservation,
        [type === 'CHECK_IN' ? 'checkInPhoto' : 'checkOutPhoto']: base64,
        [type === 'CHECK_IN' ? 'aiCheckInAnalysis' : 'aiCheckOutAnalysis']: analysis,
        status: type === 'CHECK_IN' ? ReservationStatus.IN_USE : ReservationStatus.COMPLETED
      };

      onUpdateReservation(updatedRes);
      setAnalyzing(false);
      setUploadingId(null);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">我的预约</h2>
      
      <div className="grid gap-6">
        {myReservations.map(res => (
          <div key={res.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col md:flex-row gap-6">
            
            {/* Info Section */}
            <div className="flex-1">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-bold text-gray-900">{res.studioName}</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium
                  ${res.status === ReservationStatus.IN_USE ? 'bg-blue-100 text-blue-800' : 
                    res.status === ReservationStatus.PENDING ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'}
                `}>
                  {res.status === ReservationStatus.IN_USE ? '使用中' : 
                   res.status === ReservationStatus.PENDING ? '等待审核' : '待使用'}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{res.purpose}</p>
              <div className="text-sm text-gray-500 space-y-1">
                <p>开始: {new Date(res.startTime).toLocaleString('zh-CN')}</p>
                <p>结束: {new Date(res.endTime).toLocaleString('zh-CN')}</p>
                {res.equipmentIds.length > 0 && (
                  <p className="text-indigo-600">借用设备数: {res.equipmentIds.length}</p>
                )}
              </div>
            </div>

            {/* Action Section */}
            <div className="w-full md:w-80 flex flex-col gap-4 border-t md:border-t-0 md:border-l border-gray-100 md:pl-6 md:pt-0 pt-4">
              
              {/* Check In Block */}
              <div className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">使用前检查 (Check-in)</span>
                  {res.checkInPhoto && <CheckCircle className="w-4 h-4 text-green-500" />}
                </div>
                
                {res.checkInPhoto ? (
                  <div className="relative group">
                    <img src={res.checkInPhoto} alt="Check-in" className="w-full h-32 object-cover rounded-lg border border-gray-200" />
                    {res.aiCheckInAnalysis && (
                      <div className="mt-2 bg-indigo-50 p-3 rounded-lg text-xs text-indigo-800">
                        <p className="font-bold flex items-center mb-1"><Sparkles className="w-3 h-3 mr-1"/> AI 巡检报告:</p>
                        {res.aiCheckInAnalysis}
                      </div>
                    )}
                  </div>
                ) : (
                  res.status === ReservationStatus.APPROVED && (
                    <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${analyzing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {analyzing && uploadingId === res.id ? (
                          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
                        ) : (
                          <Camera className="w-8 h-8 text-gray-400 mb-2" />
                        )}
                        <p className="text-xs text-gray-500">
                          {analyzing && uploadingId === res.id ? 'AI 正在分析环境...' : '拍照上传环境状况'}
                        </p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept="image/*"
                        disabled={analyzing}
                        onChange={(e) => handleFileUpload(e, res, 'CHECK_IN')}
                      />
                    </label>
                  )
                )}
              </div>

              {/* Check Out Block */}
              {res.status === ReservationStatus.IN_USE && (
                <div className="relative mt-2">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">使用后归还 (Check-out)</span>
                  </div>
                  <label className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors ${analyzing ? 'opacity-50 cursor-not-allowed' : ''}`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {analyzing && uploadingId === res.id ? (
                          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2" />
                        ) : (
                          <Camera className="w-8 h-8 text-gray-400 mb-2" />
                        )}
                      <p className="text-xs text-gray-500">
                         {analyzing && uploadingId === res.id ? 'AI 正在核查归还状态...' : '拍照上传归还状况'}
                      </p>
                    </div>
                    <input 
                      type="file" 
                      className="hidden" 
                      accept="image/*"
                      disabled={analyzing}
                      onChange={(e) => handleFileUpload(e, res, 'CHECK_OUT')}
                    />
                  </label>
                </div>
              )}
            </div>
          </div>
        ))}

        {myReservations.length === 0 && (
           <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
             <p className="text-gray-500">暂无进行中的预约</p>
           </div>
        )}
      </div>
    </div>
  );
};