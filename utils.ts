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