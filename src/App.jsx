import React, { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import AuthPage from './Pages/AuthPage';
import CoursesPage from './Pages/CoursesPage';
import ExamsPage from './Pages/ExamsPage';
import GradesPage from './Pages/GradesPage';
import { createCourseObject } from './Interfaces/courseModel';
import './App.css';

// App componenti, uygulamanın ana bileşenidir. Kullanıcı giriş yaptıktan sonra, kullanıcıya derslerini, sınav bilgilerini ve notlarını yönetme imkanı sunar. 

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activeTab, setActiveTab] = useState('courses');
  const [courses, setCourses] = useState([]);

  // Kullanıcı giriş yaptığında ona ait dersleri LocalStorage'dan yükle
  useEffect(() => {
    if (currentUser) {
      const key = `student_courses_${currentUser.id}`;
      const savedCourses = JSON.parse(localStorage.getItem(key) || '[]');
      setCourses(savedCourses);
    } else {
      setCourses([]);
    }
  }, [currentUser]);

  // Dersler değiştikçe LocalStorage'a kaydet
  const persistCourses = (updatedList) => {
    setCourses(updatedList);
    if (currentUser) {
      const key = `student_courses_${currentUser.id}`;
      localStorage.setItem(key, JSON.stringify(updatedList));
    }
  };

  const handleAddCourse = (courseInput) => {
    const newCourse = createCourseObject(courseInput);
    persistCourses([...courses, newCourse]);
  };

  const handleUpdateCourse = (courseId, updatedFields) => {
    const updatedList = courses.map((c) =>
      c.id === courseId ? { ...c, ...updatedFields } : c
    );
    persistCourses(updatedList);
  };

  const handleDeleteCourse = (courseId) => {
    const updatedList = courses.filter((c) => c.id !== courseId);
    persistCourses(updatedList);
  };

  const handleUpdateExamInfo = (courseId, examData) => {
    const updatedList = courses.map((c) =>
      c.id === courseId ? { ...c, exams: examData } : c
    );
    persistCourses(updatedList);
  };

  const handleUpdateGrades = (courseId, gradeData) => {
    const updatedList = courses.map((c) =>
      c.id === courseId ? { ...c, grades: gradeData } : c
    );
    persistCourses(updatedList);
  };

  const handleLogout = () => {
    localStorage.removeItem('current_user');
    setCurrentUser(null);
    setActiveTab('courses');
  };

  if (!currentUser) {
    return <AuthPage onLoginSuccess={(user) => setCurrentUser(user)} />;
  }

  return (
    <div className="app-shell">
      <Navbar
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {activeTab === 'courses' && (
          <CoursesPage
            courses={courses}
            onAddCourse={handleAddCourse}
            onUpdateCourse={handleUpdateCourse}
            onDeleteCourse={handleDeleteCourse}
          />
        )}

        {activeTab === 'exams' && (
          <ExamsPage
            courses={courses}
            onUpdateExamInfo={handleUpdateExamInfo}
          />
        )}

        {activeTab === 'grades' && (
          <GradesPage
            courses={courses}
            onUpdateGrades={handleUpdateGrades}
          />
        )}
      </main>
    </div>
  );
}

export default App;
