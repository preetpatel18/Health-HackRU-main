import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api';

function StudentPage() {
  const navigate = useNavigate();
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const savedInput = localStorage.getItem('studentInput');
    const savedOutput = localStorage.getItem('studentOutput');

    if (savedInput) {
      setInputText(savedInput);
    }

    if (savedOutput) {
      setOutputText(savedOutput);
    }
  }, []);

  async function generateContent() {
    try {
      const response = await fetch(`${API_BASE_URL}/generate-feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ inputText }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Unable to generate feedback.');
      }

      localStorage.setItem('studentOutput', data.feedback);
      return data.feedback;
    } catch (error) {
      console.error('Error generating content:', error);
      return error.message;
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    localStorage.setItem('studentInput', inputText);
    setIsLoading(true);

    const feedback = await generateContent();

    setOutputText(feedback);
    setInputText('');
    setIsLoading(false);
  }

  return (
    <main className="app-shell workspace-page">
      <nav className="topbar">
        <button type="button" className="ghost-button" onClick={() => navigate('/')}>Back</button>
        <img src="/logo.png" alt="CureBYTES" className="topbar-logo" />
      </nav>

      <section className="workspace-header">
        <p className="eyebrow">Student Workspace</p>
        <h1>Clinical note feedback</h1>
        <p>Submit patient notes and review AI-generated coaching in the same workspace.</p>
      </section>

      <form onSubmit={handleSubmit} className="student-form">
        <div className="editor-grid">
          <section className="editor-panel">
            <label htmlFor="inputText">
              <span>Medical notes</span>
              <small>{inputText.length} characters</small>
            </label>
            <textarea
              id="inputText"
              value={inputText}
              onChange={(event) => setInputText(event.target.value)}
              placeholder="Enter patient history, exam findings, and assessment notes..."
              required
              className="note-textarea"
            />
          </section>

          <section className="editor-panel">
            <label htmlFor="outputText">
              <span>Personalized feedback</span>
              <small>{isLoading ? 'Generating' : 'Ready'}</small>
            </label>
            <textarea
              id="outputText"
              value={outputText}
              readOnly
              placeholder="Feedback will appear here after submission."
              className="note-textarea feedback-textarea"
            />
          </section>
        </div>

        <div className="form-actions">
          <button type="submit" className="button primary-button" disabled={isLoading}>
            {isLoading ? 'Generating feedback...' : 'Generate feedback'}
          </button>
          <button type="button" className="button secondary-button" onClick={() => navigate('/')}>
            Home
          </button>
        </div>
      </form>
    </main>
  );
}

export default StudentPage;
