import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function TeacherPage() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState('');
  const [ratings, setRatings] = useState(Array(25).fill(null));
  const [statusMessage, setStatusMessage] = useState('');

  const options = [
    'Onset', 'Site', 'Duration', 'Radiation', 'Frequency', 'Quality and Character',
    'Progression', 'Severity', 'Aggravating and Relieving Factors', 'Associated Symptoms',
    'S.O.B. - Exertion', 'S.O.B. - while flat', 'S.O.B at right', 'Palpitations', 'Ankle Swelling',
    'Transient Loss of Consciousness', 'Intermittent Claudication', 'Fever, Fatigue', 'Smoking',
    'Hypertension', 'DM', 'F.M. of CAD', 'Previous History of CAD', 'Hyperlipidemia',
    'Obesity & Physical Inactivity'
  ];

  useEffect(() => {
    const savedOption = localStorage.getItem('teacherSelection');
    const savedRatings = localStorage.getItem('teacherRatings');
    
    if (savedOption) setSelectedOption(savedOption);
    if (savedRatings) setRatings(JSON.parse(savedRatings));
  }, []);

  const handleDropdownSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('teacherSelection', selectedOption);
    setStatusMessage(`Saved OSCE type: ${selectedOption}`);
  };

  const handleRatingChange = (index, value) => {
    const updatedRatings = [...ratings];
    updatedRatings[index] = value;
    setRatings(updatedRatings);
  };

  const handleRatingSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem('teacherRatings', JSON.stringify(ratings));
    setStatusMessage('Rubric ratings saved.');
  };

  const completedRatings = ratings.filter((rating) => rating !== null).length;

  return (
    <main className="app-shell workspace-page">
      <nav className="topbar">
        <button type="button" className="ghost-button" onClick={() => navigate('/')}>Back</button>
        <img src="/logo.png" alt="CureBYTES" className="topbar-logo" />
      </nav>

      <section className="workspace-header teacher-header">
        <div>
          <p className="eyebrow">Teacher Workspace</p>
          <h1>OSCE rubric builder</h1>
          <p>Choose a case type and score the clinical history elements students should cover.</p>
        </div>
        <div className="progress-summary">
          <span>{completedRatings}</span>
          <small>of {options.length} rated</small>
        </div>
      </section>

      {statusMessage && <p className="status-banner">{statusMessage}</p>}

      <section className="teacher-layout">
        <form onSubmit={handleDropdownSubmit} className="control-panel">
          <label htmlFor="options">OSCE type</label>
            <select
              id="options"
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
              required
            >
              <option value="" disabled>Select OSCE Type</option>
              <option value="Abdominal Pain">Abdominal Pain</option>
              <option value="Chest Pain">Chest Pain</option>
              <option value="Cough Fever">Cough Fever</option>
              <option value="GI History">GI History</option>
              <option value="Hematemesis">Hematemesis</option>
              <option value="Hemoptysis">Hemoptysis</option>
              <option value="Shortness of Breath">Shortness of Breath</option>
            </select>
          <button type="submit" className="button primary-button">Save case</button>
        </form>

        <form onSubmit={handleRatingSubmit} className="rubric-panel">
          <div className="rubric-heading">
            <div>
              <h2>Chest pain history elements</h2>
              <p>Rate how strongly each item should influence grading.</p>
            </div>
            <button type="submit" className="button primary-button">Save ratings</button>
          </div>

          <div className="rating-scale" aria-hidden="true">
            <span></span>
            <span>0</span>
            <span>1</span>
            <span>2</span>
            <span>3</span>
            <span>4</span>
          </div>

          <div className="rating-table">
            {options.map((option, rowIndex) => (
              <React.Fragment key={option}>
                <div className="rating-cell rating-label">{option}</div>
                {[0, 1, 2, 3, 4].map((value) => (
                  <label key={value} className="rating-cell rating-choice">
                    <input
                      type="radio"
                      name={`rating-${rowIndex}`}
                      value={value}
                      checked={ratings[rowIndex] === value}
                      onChange={() => handleRatingChange(rowIndex, value)}
                      required
                    />
                    <span>{value}</span>
                  </label>
                ))}
              </React.Fragment>
            ))}
          </div>
        </form>
      </section>
    </main>
  );
}

export default TeacherPage;
