import React, { useState } from 'react';
import ExamInfoModal from '../Components/ExamInfoModal';

// ExamsPage componenti, kullanıcıya vize ve final sınav tarihlerini ve salonlarını görüntüleme ve düzenleme işlemleri için bir sayfa sunar.

function ExamsPage({ courses, onUpdateExamInfo }) {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'Tarih girilmedi';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}.${parts[1]}.${parts[0]}`;
    }
    return dateStr;
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Sınav Bilgileri</h2>
          <p className="page-desc">
            Vize ve Final sınav tarihlerini/salonlarını eklemek için bir dersin üzerine tıkla.
          </p>
        </div>
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">
          <h3>Listelenecek ders bulunamadı</h3>
          <p>Önce "Derslerim" sekmesinden ders eklemelisin.</p>
        </div>
      ) : (
        <div className="cards-grid">
          {courses.map((course) => {
            const exams = course.exams || {};
            return (
              <article
                key={course.id}
                className="course-card clickable-card"
                onClick={() => setSelectedCourse(course)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setSelectedCourse(course);
                  }
                }}
              >
                <div className="course-card-top">
                  <span className="day-pill">{course.day}</span>
                  <span className="click-hint">Düzenlemek için tıkla</span>
                </div>

                <h3 className="course-title">{course.courseName}</h3>

                <div className="exam-summary-list">
                  <div className="exam-summary-item">
                    <span className="exam-tag midterm">Vize</span>
                    <div className="exam-detail">
                      <span>
                        {formatDate(exams.midtermDate)}
                        {exams.midtermTime ? ` • ${exams.midtermTime}` : ''}
                      </span>
                      <small>
                        {exams.midtermRoom ? `Salon: ${exams.midtermRoom}` : 'Salon belirtilmedi'}
                      </small>
                    </div>
                  </div>

                  <div className="exam-summary-item">
                    <span className="exam-tag final">Final</span>
                    <div className="exam-detail">
                      <span>
                        {formatDate(exams.finalDate)}
                        {exams.finalTime ? ` • ${exams.finalTime}` : ''}
                      </span>
                      <small>
                        {exams.finalRoom ? `Salon: ${exams.finalRoom}` : 'Salon belirtilmedi'}
                      </small>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      <ExamInfoModal
        isOpen={Boolean(selectedCourse)}
        onClose={() => setSelectedCourse(null)}
        course={selectedCourse}
        onSaveExam={onUpdateExamInfo}
      />
    </section>
  );
}

export default ExamsPage;
