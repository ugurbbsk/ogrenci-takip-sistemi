import React from 'react';


// Navbar componenti, uygulamanın üst kısmında yer alan navigasyon çubuğunu temsil eder.
function Navbar({ currentUser, activeTab, setActiveTab, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand">
          <span className="brand-dot"></span>
          <span className="brand-title">ÖğrenciPanel</span>
        </div>

        <nav className="navbar-links" aria-label="Ana Menü">
          <button
            type="button"
            className={`nav-btn ${activeTab === 'courses' ? 'active' : ''}`}
            onClick={() => setActiveTab('courses')}
          >
            Derslerim
          </button>
          <button
            type="button"
            className={`nav-btn ${activeTab === 'exams' ? 'active' : ''}`}
            onClick={() => setActiveTab('exams')}
          >
            Sınav Bilgisi
          </button>
          <button
            type="button"
            className={`nav-btn ${activeTab === 'grades' ? 'active' : ''}`}
            onClick={() => setActiveTab('grades')}
          >
            Sınav Notu
          </button>
        </nav>

        <div className="navbar-user">
          <span className="user-badge" title={currentUser.fullName}>
            {currentUser.fullName}
          </span>
          <button type="button" className="btn-logout" onClick={onLogout}>
            Çıkış
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
