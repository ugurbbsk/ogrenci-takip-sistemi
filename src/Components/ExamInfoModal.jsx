import React, { useState, useEffect } from 'react';


// ExamInfoModal companenti yani sınav bilgilerini düzenlemek için kullanılan bir modal penceresidir. Bu modal, kullanıcıya vize ve final sınavlarının tarih, saat ve salon bilgilerini girmesi için bir form sunar.

function ExamInfoModal({ isOpen, onClose, course, onSaveExam }) {
  const [midtermDate, setMidtermDate] = useState('');
  const [midtermTime, setMidtermTime] = useState('');
  const [midtermRoom, setMidtermRoom] = useState('');
  const [finalDate, setFinalDate] = useState('');
  const [finalTime, setFinalTime] = useState('');
  const [finalRoom, setFinalRoom] = useState('');

  useEffect(() => {
    if (course && course.exams) {
      setMidtermDate(course.exams.midtermDate || '');
      setMidtermTime(course.exams.midtermTime || '');
      setMidtermRoom(course.exams.midtermRoom || '');
      setFinalDate(course.exams.finalDate || '');
      setFinalTime(course.exams.finalTime || '');
      setFinalRoom(course.exams.finalRoom || '');
    }
  }, [course, isOpen]);

  if (!isOpen || !course) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveExam(course.id, {
      midtermDate,
      midtermTime,
      midtermRoom: midtermRoom.trim(),
      finalDate,
      finalTime,
      finalRoom: finalRoom.trim(),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Sınav Bilgileri</h3>
            <p className="modal-subtitle">{course.courseName}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="exam-section-box">
            <h4 className="exam-section-title">Vize Sınavı</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="midtermDate">Vize Tarihi</label>
                <input
                  id="midtermDate"
                  type="date"
                  value={midtermDate}
                  onChange={(e) => setMidtermDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="midtermTime">Vize Saati</label>
                <input
                  id="midtermTime"
                  type="time"
                  value={midtermTime}
                  onChange={(e) => setMidtermTime(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="midtermRoom">Sınav Salonu / Sınıfı</label>
              <input
                id="midtermRoom"
                type="text"
                placeholder="Örn: D-102"
                value={midtermRoom}
                onChange={(e) => setMidtermRoom(e.target.value)}
              />
            </div>
          </div>

          <div className="exam-section-box">
            <h4 className="exam-section-title">Final Sınavı</h4>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="finalDate">Final Tarihi</label>
                <input
                  id="finalDate"
                  type="date"
                  value={finalDate}
                  onChange={(e) => setFinalDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="finalTime">Final Saati</label>
                <input
                  id="finalTime"
                  type="time"
                  value={finalTime}
                  onChange={(e) => setFinalTime(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="finalRoom">Sınav Salonu / Sınıfı</label>
              <input
                id="finalRoom"
                type="text"
                placeholder="Örn: Konferans Salonu"
                value={finalRoom}
                onChange={(e) => setFinalRoom(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              İptal
            </button>
            <button type="submit" className="btn-primary">
              Sınav Bilgilerini Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ExamInfoModal;
