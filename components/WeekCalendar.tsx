import React from 'react';
import { getDisplayDate, getWeekDays } from '../utils';
import { ChevronLeft, ChevronRight } from 'lucide-react';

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

export default WeekCalendar;