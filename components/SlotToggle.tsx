import React from 'react';
import { TimeSlot } from '../types';
import { Sun, Moon, Utensils } from 'lucide-react';

interface SlotToggleProps {
  slot: TimeSlot;
  isSelected: boolean;
  onToggle: () => void;
}

const SlotToggle: React.FC<SlotToggleProps> = ({ slot, isSelected, onToggle }) => {
  const getIcon = () => {
    switch (slot) {
      case TimeSlot.MORNING: return <Sun className="w-4 h-4" />;
      case TimeSlot.LUNCH: return <Utensils className="w-4 h-4" />;
      case TimeSlot.DINNER: return <Moon className="w-4 h-4" />;
    }
  };

  const getColor = () => {
    switch (slot) {
      case TimeSlot.MORNING: return isSelected ? 'bg-orange-100 text-orange-600 border-orange-200' : 'text-gray-400 bg-gray-50 border-transparent';
      case TimeSlot.LUNCH: return isSelected ? 'bg-green-100 text-green-600 border-green-200' : 'text-gray-400 bg-gray-50 border-transparent';
      case TimeSlot.DINNER: return isSelected ? 'bg-indigo-100 text-indigo-600 border-indigo-200' : 'text-gray-400 bg-gray-50 border-transparent';
    }
  };

  return (
    <button
      onClick={onToggle}
      className={`
        flex flex-1 flex-col items-center justify-center py-3 px-2 rounded-xl border-2 transition-all duration-200
        ${getColor()}
        ${isSelected ? 'shadow-sm font-semibold' : 'hover:bg-gray-100'}
      `}
    >
      <div className="mb-1">{getIcon()}</div>
      <span className="text-xs">{slot}</span>
    </button>
  );
};

export default SlotToggle;
