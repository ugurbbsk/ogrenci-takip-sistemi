import React, { useState } from 'react';
import CourseModal from '../Components/CourseModal';

// CoursesPage componenti, kullanıcıya derslerini görüntüleme, ekleme, düzenleme ve silme işlemleri için bir sayfa sunar. 

function CoursesPage({ courses, onAddCourse, onUpdateCourse, onDeleteCourse }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);

  const handleOpenAdd = () => {
    setEditingCourse(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setIsModalOpen(true);
  };

  const handleSave = (courseData) => {
    if (editingCourse) {
      onUpdateCourse(editingCourse.id, courseData);
    } else {
      onAddCourse(courseData);
    }
  };

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h2>Derslerim</h2>
          <p className="page-desc">
            Dönem boyunca aldığın dersleri ekleyebilir, düzenleyebilir veya silebilirsin.
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={handleOpenAdd}>
          + Ders Ekle
        </button>
      </div>

      {courses.length === 0 ? (
        <div className="empty-state">
          <h3>Henüz eklenmiş bir dersin yok</h3>
          <p>Sağ üstteki "+ Ders Ekle" butonuna basarak ilk dersini ekleyebilirsin.</p>
          <button type="button" className="btn-primary" onClick={handleOpenAdd}>
            İlk Dersini Ekle
          </button>
        </div>
      ) : (
        <div className="cards-grid">
          {courses.map((course) => (
            <article key={course.id} className="course-card">
              <div className="course-card-top">
                <span className="day-pill">{course.day}</span>
                <span className="time-text">{course.time}</span>
              </div>

              <h3 className="course-title">{course.courseName}</h3>

              <div className="course-meta">
                <span>Sınıf:</span>
                <strong>{course.classroom}</strong>
              </div>

              <div className="course-actions">
                <button
                  type="button"
                  className="btn-edit"
                  onClick={() => handleOpenEdit(course)}
                >
                  Düzenle
                </button>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => onDeleteCourse(course.id)}
                >
                  Sil
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <CourseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingCourse={editingCourse}
      />
    </section>
  );
}

export default CoursesPage;
