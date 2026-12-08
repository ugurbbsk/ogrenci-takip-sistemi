import React, { useState } from 'react';
import { createUserObject } from '../Interfaces/courseModel';

// AuthPage componenti, kullanıcıya giriş yapma veya kayıt olma işlemleri için bir sayfa sunar. Bu sayfa, kullanıcıya ad soyad ve şifre girmesi için bir form sağlar ve girilen bilgilere göre kullanıcıyı doğrular veya yeni bir kullanıcı oluşturur.

function AuthPage({ onLoginSuccess }) {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [infoMessage, setInfoMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setInfoMessage('');

    const cleanName = fullName.trim();
    const cleanPass = password.trim();

    if (!cleanName || !cleanPass) {
      setError('Lütfen Ad Soyad ve Şifre alanlarını doldurun.');
      return;
    }

    const storedUsers = JSON.parse(localStorage.getItem('student_users') || '[]');

    if (isRegisterMode) {
      const exists = storedUsers.some(
        (u) => u.fullName.toLowerCase() === cleanName.toLowerCase()
      );
      if (exists) {
        setError('Bu Ad Soyad ile kayıtlı bir kullanıcı zaten var. Giriş yapabilirsiniz.');
        return;
      }

      const newUser = createUserObject({ fullName: cleanName, password: cleanPass });
      const updatedUsers = [...storedUsers, newUser];
      localStorage.setItem('student_users', JSON.stringify(updatedUsers));
      localStorage.setItem('current_user', JSON.stringify(newUser));
      onLoginSuccess(newUser);
    } else {
      const matchedUser = storedUsers.find(
        (u) =>
          u.fullName.toLowerCase() === cleanName.toLowerCase() &&
          u.password === cleanPass
      );

      if (!matchedUser) {
        setError(
          'Kullanıcı bulunamadı veya şifre hatalı. Hesabınız yoksa aşağıdan "Kayıt Ol" seçeneğini kullanın.'
        );
        return;
      }

      localStorage.setItem('current_user', JSON.stringify(matchedUser));
      onLoginSuccess(matchedUser);
    }
  };

  const toggleMode = () => {
    setIsRegisterMode((prev) => !prev);
    setError('');
    setInfoMessage('');
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">ÖP</div>
          <h1>Öğrenci Takip Sistemi</h1>
          <p>
            {isRegisterMode
              ? 'Derslerini ve sınavlarını yönetmek için hemen kayıt ol.'
              : 'Devam etmek için öğrenci hesabınla giriş yap.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="form-error">{error}</div>}
          {infoMessage && <div className="form-success">{infoMessage}</div>}

          <div className="form-group">
            <label htmlFor="fullName">Ad Soyad</label>
            <input
              id="fullName"
              type="text"
              placeholder="Örn: Uğur Aydın"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Şifre</label>
            <input
              id="password"
              type="password"
              placeholder="Şifrenizi girin"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="btn-primary btn-full">
            {isRegisterMode ? 'Kayıt Ol ve Giriş Yap' : 'Giriş Yap'}
          </button>
        </form>

        <div className="auth-footer">
          <span>
            {isRegisterMode ? 'Zaten hesabın var mı?' : 'Henüz hesabın yok mu?'}
          </span>
          <button type="button" className="btn-link" onClick={toggleMode}>
            {isRegisterMode ? 'Giriş Yap' : 'Kayıt Ol'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
