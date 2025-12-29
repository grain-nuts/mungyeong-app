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