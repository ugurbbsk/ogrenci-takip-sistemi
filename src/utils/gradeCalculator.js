/**
 * 100'lük sistemdeki Vize (%40) ve Final (%60) notlarından
 * ağırlıklı ortalamayı, harf notunu ve 4'lük katsayıyı hesaplar.
 */
export function calculateCourseResult(midtermRaw, finalRaw) {
  const hasMidterm = midtermRaw !== '' && midtermRaw !== null && midtermRaw !== undefined;
  const hasFinal = finalRaw !== '' && finalRaw !== null && finalRaw !== undefined;

  if (!hasMidterm && !hasFinal) {
    return {
      status: 'empty',
      average100: null,
      letter: '-',
      point4: null,
      badgeType: 'neutral',
    };
  }

  if (hasMidterm && !hasFinal) {
    return {
      status: 'partial',
      average100: null,
      letter: 'Final Bekleniyor',
      point4: null,
      badgeType: 'pending',
    };
  }

  if (!hasMidterm && hasFinal) {
    return {
      status: 'partial',
      average100: null,
      letter: 'Vize Bekleniyor',
      point4: null,
      badgeType: 'pending',
    };
  }

  const midterm = Number(midtermRaw);
  const finalScore = Number(finalRaw);
  const weighted = Number((midterm * 0.4 + finalScore * 0.6).toFixed(2));

  let letter = 'FF';
  let point4 = 0.0;
  let badgeType = 'fail';

  if (weighted >= 90) {
    letter = 'AA';
    point4 = 4.0;
    badgeType = 'pass';
  } else if (weighted >= 85) {
    letter = 'BA';
    point4 = 3.5;
    badgeType = 'pass';
  } else if (weighted >= 80) {
    letter = 'BB';
    point4 = 3.0;
    badgeType = 'pass';
  } else if (weighted >= 75) {
    letter = 'CB';
    point4 = 2.5;
    badgeType = 'pass';
  } else if (weighted >= 70) {
    letter = 'CC';
    point4 = 2.0;
    badgeType = 'pass';
  } else if (weighted >= 65) {
    letter = 'DC';
    point4 = 1.5;
    badgeType = 'conditional';
  } else if (weighted >= 60) {
    letter = 'DD';
    point4 = 1.0;
    badgeType = 'conditional';
  } else {
    letter = 'FF';
    point4 = 0.0;
    badgeType = 'fail';
  }

  return {
    status: 'completed',
    average100: weighted,
    letter,
    point4,
    badgeType,
  };
}

/**
 * Tamamlanmış (hem vize hem final girilmiş) derslerin 4'lük sisteme göre genel ortalamasını döndürür.
 */
export function calculateGPA(courses) {
  let totalPoints = 0;
  let completedCount = 0;

  courses.forEach((course) => {
    const result = calculateCourseResult(course.grades?.midterm, course.grades?.final);
    if (result.status === 'completed' && result.point4 !== null) {
      totalPoints += result.point4;
      completedCount += 1;
    }
  });

  if (completedCount === 0) {
    return {
      gpa: null,
      completedCount: 0,
    };
  }

  return {
    gpa: Number((totalPoints / completedCount).toFixed(2)),
    completedCount,
  };
}
