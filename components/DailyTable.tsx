import React, { useMemo } from 'react';
import { User, TimeSlot, TIME_SLOTS, DailyRegistration } from '../types';
import { Check } from 'lucide-react';

interface DailyTableProps {
  users: User[];
  dailyData: DailyRegistration;
  onToggle: (userName: string, slot: TimeSlot) => void;
}

const DailyTable: React.FC<DailyTableProps> = ({ users, dailyData, onToggle }) => {
  // Stats Calculation
  const stats = useMemo(() => {
    const slotStats = {
      [TimeSlot.MORNING]: { total: 0, male: 0, female: 0 },
      [TimeSlot.LUNCH]: { total: 0, male: 0, female: 0 },
      [TimeSlot.DINNER]: { total: 0, male: 0, female: 0 },
    };

    users.forEach(user => {
      TIME_SLOTS.forEach(slot => {
        if (dailyData[user.name]?.[slot]) {
          if (user.gender === 'male') {
            slotStats[slot].male++;
          } else {
            slotStats[slot].female++;
          }
          slotStats[slot].total++;
        }
      });
    });

    return { slotStats };
  }, [users, dailyData]);

  return (
    <div className="flex flex-col space-y-4">
      {/* Daily Summary Cards (Split by Meal) */}
      <div className="grid grid-cols-3 gap-2">
        {TIME_SLOTS.map((slot) => (
          <div key={slot} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center">
             <span className="text-xs font-bold text-gray-500 mb-1">{slot}</span>
             <div className="text-xl font-extrabold text-gray-800 leading-none mb-2">
               {stats.slotStats[slot].total}
             </div>
             <div className="flex items-center gap-2 text-[11px] font-medium">
                <span className="text-blue-500 bg-blue-50 px-1.5 py-0.5 rounded">남 {stats.slotStats[slot].male}</span>
                <span className="text-pink-500 bg-pink-50 px-1.5 py-0.5 rounded">여 {stats.slotStats[slot].female}</span>
             </div>
          </div>
        ))}
      </div>

      {/* Excel-like Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse min-w-[320px]">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
              <tr>
                {/* Widen column for 3-char names and prevent wrapping */}
                <th className="px-3 py-3 w-28 whitespace-nowrap text-center text-xs">이름</th>
                {TIME_SLOTS.map(slot => (
                  <th key={slot} className="px-1 py-3 text-center min-w-[60px] text-xs">{slot}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-3 py-2">
                    <div className="flex items-center justify-center">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold mr-2 shrink-0 ${user.gender === 'male' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600'}`}>
                        {user.name[0]}
                      </div>
                      <span className={`font-semibold text-sm whitespace-nowrap ${user.gender === 'male' ? 'text-blue-900' : 'text-pink-900'}`}>{user.name}</span>
                    </div>
                  </td>
                  {TIME_SLOTS.map(slot => {
                     const isSelected = dailyData[user.name]?.[slot];
                     return (
                       <td key={slot} className="p-1 text-center align-middle">
                         <button
                           onClick={() => onToggle(user.name, slot)}
                           className={`w-full h-10 rounded-lg flex items-center justify-center transition-all duration-200 active:scale-95 ${
                             isSelected 
                               ? (user.gender === 'male' ? 'bg-blue-500 text-white shadow-sm' : 'bg-pink-500 text-white shadow-sm')
                               : 'bg-gray-50 text-gray-300 hover:bg-gray-100'
                           }`}
                         >
                           {isSelected ? <Check size={18} strokeWidth={3} /> : <div className="w-1.5 h-1.5 rounded-full bg-gray-200" />}
                         </button>
                       </td>
                     );
                  })}
                </tr>
              ))}
            </tbody>
            {/* Footer Row for Per-Slot Stats */}
            <tfoot className="bg-gray-50 font-semibold text-gray-600 border-t border-gray-200">
               <tr>
                 <td className="px-3 py-3 text-center text-xs">합계</td>
                 {TIME_SLOTS.map(slot => (
                   <td key={slot} className="text-center py-2 text-xs">
                     <div className="flex flex-col items-center justify-center">
                       <span className="text-gray-900 font-bold mb-0.5">{stats.slotStats[slot].total}</span>
                       <div className="flex gap-1 text-[9px] text-gray-400 font-normal">
                         <span className="text-blue-500">M:{stats.slotStats[slot].male}</span>
                         <span className="text-pink-500">F:{stats.slotStats[slot].female}</span>
                       </div>
                     </div>
                   </td>
                 ))}
               </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DailyTable;