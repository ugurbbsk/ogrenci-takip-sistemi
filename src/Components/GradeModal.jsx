import React, { useState, useEffect } from 'react';
import { calculateCourseResult } from '../utils/gradeCalculator';

// GradeModal componenti, kullanıcıya vize ve final sınav notlarını girmesi için bir modal penceresi sunar. Bu modal, kullanıcıya 100'lük sisteme göre notları girmesi için bir form sağlar ve girilen notlara göre ders ortalamasını ve harf notunu hesaplar.

function GradeModal({ isOpen, onClose, course, onSaveGrades }) {
  const [midterm, setMidterm] = useState('');
  const [finalScore, setFinalScore] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (course && course.grades) {
      setMidterm(course.grades.midterm !== '' ? String(course.grades.midterm) : '');
      setFinalScore(course.grades.final !== '' ? String(course.grades.final) : '');
    }
    setError('');
  }, [course, isOpen]);

  if (!isOpen || !course) return null;

  const isValidScore = (val) => {
    if (val === '') return true;
    const num = Number(val);
    return !Number.isNaN(num) && num >= 0 && num <= 100;
  };

  const previewResult =
    isValidScore(midterm) && isValidScore(finalScore)
      ? calculateCourseResult(midterm, finalScore)
      : null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValidScore(midterm) || !isValidScore(finalScore)) {
      setError('Notlar 100’lük sisteme göre 0 ile 100 arasında olmalıdır.');
      return;
    }

    onSaveGrades(course.id, {
      midterm: midterm === '' ? '' : Number(midterm),
      final: finalScore === '' ? '' : Number(finalScore),
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>Sınav Notu Girişi (100'lük Sistem)</h3>
            <p className="modal-subtitle">{course.courseName}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Kapat">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="midtermInput">1. Vize Notu (%40 Etkili)</label>
            <input
              id="midtermInput"
              type="number"
              min="0"
              max="100"
              step="1"
              placeholder="0 - 100 arası not girin"
              value={midterm}
              onChange={(e) => setMidterm(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="finalInput">2. Final Notu (%60 Etkili)</label>
            <input
              id="finalInput"
              type="number"
              min="0"
              max="100"
              step="1"
              placeholder="0 - 100 arası not girin"
              value={finalScore}
              onChange={(e) => setFinalScore(e.target.value)}
            />
          </div>

          {previewResult && previewResult.status === 'completed' && (
            <div className="grade-preview-box">
              <div>
                <span className="preview-label">Ders Ortalaması:</span>
                <strong>{previewResult.average100} / 100</strong>
              </div>
              <div className="preview-right">
                <span className={`letter-badge badge-${previewResult.badgeType}`}>
                  {previewResult.letter}
                </span>
                <span className="point4-text">({previewResult.point4.toFixed(2)})</span>
              </div>
            </div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              İptal
            </button>
            <button type="submit" className="btn-primary">
              Notları Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default GradeModal;
