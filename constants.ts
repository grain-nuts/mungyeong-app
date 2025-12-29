export interface User {
  id: string;
  name: string;
  avatarColor: string;
  gender: 'male' | 'female';
}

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