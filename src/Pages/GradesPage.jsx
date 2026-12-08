import React, { useState } from 'react';
import GradeModal from '../Components/GradeModal';
import { calculateCourseResult, calculateGPA } from '../utils/gradeCalculator';

// GradesPage componenti, kullanıcıya vize ve final sınav notlarını görüntüleme ve düzenleme işlemleri için bir sayfa sunar.

function GradesPage({ courses, onUpdateGrades }) {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const { gpa, completedCount } = calculateGPA(courses);

  let gpaStatusClass = 'gpa-neutral';
  let gpaStatusLabel = 'Henüz tamamlanan not yok';

  if (gpa !== null) {
    if (gpa < 2.0) {
      gpaStatusClass = 'gpa-low';
      gpaStatusLabel = 'Düşük Ortalama (< 2.00)';
    } else {
      gpaStatusClass = 'gpa-high';
      gpaStatusLabel = 'İyi Ortalama (≥ 2.00)';
    }
  }

  return (
    <section className="page-container">
      {/* En sol üstte bir tık büyük 4'lük sistem ortalama göstergesi */}
      <div className="grades-top-bar">
        <div className={`gpa-highlight-card ${gpaStatusClass}`}>
          <span className="gpa-caption">Genel Ortalama (4'lük Sistem)</span>
          <div className="gpa-big-value">
            {gpa !== null ? gpa.toFixed(2) : '--'}
            <span className="gpa-max"> / 4.00</span>
          </div>
          <span className="gpa-status-text">
            {gpaStatusLabel}
            {completedCount > 0 ? ` • ${completedCount} Ders Hesaplandı` : ''}
          </span>
        </div>

        <div className="grades-header-info">
          <h2>Sınav Notları</h2>
          <p className="page-desc">
            Vize (%40) ve Final (%60) notlarını 100'lük sisteme göre girmek için dersin üzerine tıkla.
          </p>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">
          <h3>Not girilecek ders bulunamadı</h3>
          <p>Önce "Derslerim" bölümünden derslerini eklemelisin.</p>
        </div>
      ) : (
        <div className="grades-list">
          {courses.map((course) => {
            const midterm = course.grades?.midterm;
            const finalScore = course.grades?.final;
            const result = calculateCourseResult(midterm, finalScore);

            return (
              <article
                key={course.id}
                className="grade-row-card clickable-card"
                onClick={() => setSelectedCourse(course)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedCourse(course);
                  }
                }}
              >
                <div className="grade-course-main">
                  <div className="grade-title-row">
                    <h3>{course.courseName}</h3>
                    <span className={`letter-badge badge-${result.badgeType}`}>
                      {result.letter}
                    </span>
                  </div>
                  <span className="grade-sub-meta">
                    {course.day} • {course.time} • {course.classroom}
                  </span>
                </div>

                <div className="grade-scores-group">
                  <div className="score-box">
                    <span className="score-label">Vize</span>
                    <strong>{midterm !== '' && midterm !== undefined ? midterm : '-'}</strong>
                  </div>
                  <div className="score-box">
                    <span className="score-label">Final</span>
                    <strong>
                      {finalScore !== '' && finalScore !== undefined ? finalScore : '-'}
                    </strong>
                  </div>
                  <div className="score-box avg-box">
                    <span className="score-label">Ort.</span>
                    <strong>{result.average100 !== null ? result.average100 : '-'}</strong>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <GradeModal
        isOpen={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        course={selectedCourse}
        onSaveGrades={onUpdateGrades}
      />
    </section>
  );
}

export default GradesPage;
