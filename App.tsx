import React, { useState, useEffect, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';

// --- Types ---
export enum TimeSlot {
  MORNING = '아침',
  LUNCH = '점심',
  DINNER = '저녁',
}

export const TIME_SLOTS = [TimeSlot.MORNING, TimeSlot.LUNCH, TimeSlot.DINNER];

export interface DailyRegistration {
  [userName: string]: {
    [key in TimeSlot]: boolean;
  };
}

export interface WeeklyRegistration {
  [dateString: string]: DailyRegistration;
}

export interface User {
  id: string;
  name: string;
  avatarColor: string;
  gender: 'male' | 'female';
}

// --- Constants & Data Generation ---

const MALE_ADDITIONAL_NAMES = [
  '호날두', 'ㄱㄱㄱ', 'ㄱㄱㄴ', 'ㄱㄱㄷ', 'ㄱㄱㅁ', 'ㄱㄱㄹ', 'ㄱㄱㅂ', 'ㄱㄱㅅ',
  'ㄱㄱㅇ', 'ㄱㄱㅈ', 'ㄱㄱㅊ', 'ㄱㄱㅋ', 'ㄱㄱㅌ', 'ㄱㄱㅍ', 'ㄱㄱㅎ'
];

const FEMALE_ADDITIONAL_NAMES = [
  'ㅇㅇㅇ', 'ㅇㅇㄹ', 'ㅇㅇㅎ', 'ㅇㅇㄱ', 'ㅇㅇㄷ', 'ㅇㅇㅈ', 'ㅇㅇㅂ',
  'ㅇㅇㅁ', 'ㅇㅇㄴ', 'ㅇㅇㅋ', 'ㅇㅇㅌ', 'ㅇㅇㅊ', 'ㅇㅇㅍ', 'ㅎㅎㅇ',
  'ㅎㅎㄱ', 'ㅎㅎㄴ', 'ㅎㅎㅌ'
];

const createUsers = (names: string[], gender: 'male' | 'female', idPrefix: string): User[] => {
  return names.map((name, index) => ({
    id: `${idPrefix}-${index}`,
    name,
    avatarColor: gender === 'male' ? 'bg-blue-100 text-blue-600' : 'bg-pink-100 text-pink-600',
    gender,
  }));
};

export const USERS: User[] = [
  { id: '1', name: '철수', avatarColor: 'bg-blue-100 text-blue-600', gender: 'male' },
  { id: '2', name: '영희', avatarColor: 'bg-blue-100 text-blue-600', gender: 'male' },
  { id: '3', name: '바둑이', avatarColor: 'bg-blue-100 text-blue-600', gender: 'male' },
  ...createUsers(MALE_ADDITIONAL_NAMES, 'male', 'male-custom'),
  ...createUsers(FEMALE_ADDITIONAL_NAMES, 'female', 'female-custom'),
];

export const DAYS_TO_SHOW = 7;

// --- Utils ---
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const getDisplayDate = (date: Date): { dayName: string; dateNum: string; fullDate: string } => {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return {
    dayName: days[date.getDay()],
    dateNum: String(date.getDate()),
    fullDate: formatDate(date),
  };
};

export const getWeekDays = (startDate: Date): Date[] => {
  const dates: Date[] = [];
  const start = new Date(startDate);
  for (let i = 0; i < 7; i++) {
    const nextDay = new Date(start);
    nextDay.setDate(start.getDate() + i);
    dates.push(nextDay);
  }
  return dates;
};

// --- Components ---

// WeekCalendar Component
interface WeekCalendarProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
  startDate: Date;
  onPrevWeek: () => void;
  onNextWeek: () => void;
}

const WeekCalendar: React.FC<WeekCalendarProps> = ({ 
  selectedDate, 
  onSelectDate,
  startDate,
  onPrevWeek,
  onNextWeek
}) => {
  const days = getWeekDays(startDate);

  return (
    <div className="bg-white shadow-sm border-b sticky top-0 z-10">
      <div className="max-w-md mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={onPrevWeek}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-bold text-gray-800">
            {startDate.getMonth() + 1}월 {Math.ceil(startDate.getDate() / 7)}주차 일정
          </h2>
          <button 
            onClick={onNextWeek}
            className="p-1 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
        
        <div className="flex justify-between space-x-2 overflow-x-auto pb-2 scrollbar-hide">
          {days.map((date) => {
            const { dayName, dateNum, fullDate } = getDisplayDate(date);
            const isSelected = selectedDate === fullDate;
            const isSunday = date.getDay() === 0;
            const isSaturday = date.getDay() === 6;

            let textColor = 'text-gray-600';
            if (isSunday) textColor = 'text-red-500';
            if (isSaturday) textColor = 'text-blue-500';
            if (isSelected) textColor = 'text-white';

            return (
              <button
                key={fullDate}
                onClick={() => onSelectDate(fullDate)}
                className={`flex flex-col items-center justify-center min-w-[3.5rem] py-3 rounded-2xl transition-all duration-200 ${
                  isSelected
                    ? 'bg-indigo-600 shadow-md transform scale-105'
                    : 'bg-gray-50 hover:bg-gray-100'
                }`}
              >
                <span className={`text-xs font-medium mb-1 ${isSelected ? 'text-indigo-200' : 'text-gray-400'}`}>
                  {dayName}
                </span>
                <span className={`text-lg font-bold ${textColor}`}>
                  {dateNum}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// DailyTable Component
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

// --- App Component ---
const App: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(new Date()));
  const [currentWeekStart, setCurrentWeekStart] = useState<Date>(new Date());
  const [registrations, setRegistrations] = useState<WeeklyRegistration>({});

  // Initialize mock data structure for demo purposes if empty
  useEffect(() => {
    // In a real app, you might fetch this from a server
  }, []);

  const handlePrevWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() - 7);
    setCurrentWeekStart(newDate);
  };

  const handleNextWeek = () => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + 7);
    setCurrentWeekStart(newDate);
  };

  const toggleRegistration = (userName: string, slot: TimeSlot) => {
    setRegistrations((prev) => {
      const dailyData = prev[selectedDate] || {};
      const userData = dailyData[userName] || {
        [TimeSlot.MORNING]: false,
        [TimeSlot.LUNCH]: false,
        [TimeSlot.DINNER]: false,
      };

      const newUserData = {
        ...userData,
        [slot]: !userData[slot],
      };

      return {
        ...prev,
        [selectedDate]: {
          ...dailyData,
          [userName]: newUserData,
        },
      };
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20 font-sans">
      {/* Header */}
      <header className="bg-white px-6 pt-12 pb-6 border-b sticky top-0 z-20 shadow-sm">
        <h1 className="text-2xl font-extrabold text-gray-900">문경 학사 식사 신청</h1>
      </header>

      {/* Calendar Strip */}
      <WeekCalendar
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
        startDate={currentWeekStart}
        onPrevWeek={handlePrevWeek}
        onNextWeek={handleNextWeek}
      />

      {/* Main Content */}
      <main className="max-w-md mx-auto px-4 py-6">
        
        {/* Excel-like Table View with Stats */}
        <DailyTable 
          users={USERS} 
          dailyData={registrations[selectedDate] || {}}
          onToggle={toggleRegistration}
        />
        
      </main>
    </div>
  );
};

export default App;