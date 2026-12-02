export const DAYS_OF_WEEK = [
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
  'Cumartesi',
  'Pazar',
];

export function createUserObject({ fullName, password }) {
  return {
    id: Date.now().toString(),
    fullName: fullName.trim(),
    password: password.trim(),
    createdAt: new Date().toISOString(),
  };
}

export function createCourseObject({ courseName, day, time, classroom }) {
  return {
    id: Date.now().toString() + Math.random().toString(36).substring(2, 6),
    courseName: courseName.trim(),
    day,
    time,
    classroom: classroom.trim(),
    exams: {
      midtermDate: '',
      midtermTime: '',
      midtermRoom: '',
      finalDate: '',
      finalTime: '',
      finalRoom: '',
    },
    grades: {
      midterm: '',
      final: '',
    },
  };
}
