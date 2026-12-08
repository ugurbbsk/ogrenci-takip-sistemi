import React, { useState, useEffect } from 'react';
import { DAYS_OF_WEEK } from '../Interfaces/courseModel';

// CourseModal componenti, kullanıcıya ders ekleme veya düzenleme işlemleri için bir modal penceresi sunar. Bu modal, kullanıcıya ders adı, günü, saati ve sınıf bilgilerini girmesi için bir form sağlar.

function CourseModal({ isOpen, onClose, onSave, editingCourse }) {
  const [courseName, setCourseName] = useState('');
  const [day, setDay] = useState('Pazartesi');
  const [time, setTime] = useState('09:00');
  const [classroom, setClassroom] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingCourse) {
      setCourseName(editingCourse.courseName);
      setDay(editingCourse.day);
      setTime(editingCourse.time);
      setClassroom(editingCourse.classroom);
    } else {
      setCourseName('');
      setDay('Pazartesi');
      setTime('09:00');
      setClassroom('');
    }
    setError('');
  }, [editingCourse, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!courseName.trim() || !day || !time || !classroom.trim()) {
      setError('Lütfen tüm alanları eksiksiz doldurun.');
      return;
    }

    onSave({
      courseName: courseName.trim(),
      day,
      time,
      classroom: classroom.trim(),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editingCourse ? 'Dersi Güncelle' : 'Yeni Ders Ekle'}</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="courseName">Ders Adı</label>
            <input
              id="courseName"
              type="text"
              placeholder="Örn: Yönetim Bilişim Sistemleri"
              value={courseName}
              onChange={(e) => setCourseName(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="courseDay">Ders Günü</label>
              <select
                id="courseDay"
                value={day}
                onChange={(e) => setDay(e.target.value)}
              >
                {DAYS_OF_WEEK.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="courseTime">Ders Saati</label>
              <input
                id="courseTime"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="courseClassroom">Ders Sınıfı / Derslik</label>
            <input
              id="courseClassroom"
              type="text"
              placeholder="Örn: B-204 veya Amfi-1"
              value={classroom}
              onChange={(e) => setClassroom(e.target.value)}
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              İptal
            </button>
            <button type="submit" className="btn-primary">
              {editingCourse ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CourseModal;
