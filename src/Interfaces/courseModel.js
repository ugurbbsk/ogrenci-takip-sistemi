export const DAYS_OF_WEEK = [
  'Pazartesi',
  'Salı',
  'Çarşamba',
  'Perşembe',
  'Cuma',
  'Cumartesi',
  'Pazar',
];

// Kullanıcı nesnesi oluşturmak için bir yardımcı fonksiyon. Bu fonksiyon, kullanıcı adı ve şifreyi alır ve bir kullanıcı nesnesi döndürür.

export function createUserObject({ fullName, password }) {
  return {
    id: Date.now().toString(),
    fullName: fullName.trim(),
    password: password.trim(),
    createdAt: new Date().toISOString(),
  };
}

// Ders nesnesi oluşturmak için bir yardımcı fonksiyon. Bu fonksiyon, ders adı, günü, saati ve sınıfı alır ve bir ders nesnesi döndürür. Ayrıca, dersin sınav bilgilerini ve notlarını da başlatır.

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
