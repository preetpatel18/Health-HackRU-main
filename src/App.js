import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { getHelloMessage } from './apiService';
import TeacherPage from './TeacherPage';
import StudentPage from './StudentPage';
import './App.css';

function HomePage() {
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    getHelloMessage()
      .then((data) => setMessage(data.message))
      .catch(() => setMessage("Select an option"));
  }, []);

  return (
    <main className="app-shell home-page">
      <section className="home-panel">
        <div className="brand-lockup">
          <img src="/logo.png" alt="CureBYTES" className="brand-logo" />
          <div>
            <p className="eyebrow">Clinical Documentation Feedback</p>
            <h1>Welcome to CureBYTES</h1>
          </div>
        </div>
        <p className="hero-copy">
          AI-supported review for medical students practicing patient notes, with instructor-ready rubric tools for clinical communication.
        </p>
        <p className="status-pill">{message || 'Choose a workspace'}</p>
        <div className="action-grid">
          <button className="workspace-button primary" onClick={() => navigate('/student')}>
            <span className="button-kicker">Student</span>
            <span>Practice notes and get feedback</span>
          </button>
          <button className="workspace-button" onClick={() => navigate('/teacher')}>
            <span className="button-kicker">Teacher</span>
            <span>Configure rubric and ratings</span>
          </button>
        </div>
      </section>
    </main>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/teacher" element={<TeacherPage />} />
        <Route path="/student" element={<StudentPage />} />
      </Routes>
    </Router>
  );
}




export default App;
